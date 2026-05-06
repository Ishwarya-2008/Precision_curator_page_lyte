import { CharStream, CommonTokenStream, ANTLRErrorListener } from "antlr4ng";
import { SearchQueryLexer } from "./generated/SearchQueryLexer";
import { SearchQueryParser } from "./generated/SearchQueryParser";
import { CodeCompletionCore } from "antlr4-c3";

interface Field {
    name: string;
    type: string;
    possibleValues?: Array<{ value: string; key: number } | string>;
    searchable?: boolean;
    groupByEnabled?: boolean;
    aggregationEnabled?: boolean;
    isParent?: boolean;
    isChild?: boolean;
    operators?: string[];
    suffixType?: string;
    suffixes?: string[];
}

interface LogType {
    name: string;
    fields: Field[];
    indexPartitions?: string[];
}

interface SchemaSuggestContext {
    rule: number;
    ruleList: number[];
    activeLogType: LogType | undefined;
    logTypes: LogType[];
}

interface Config {
    handleError: (err: { line: number; column: number; msg: string }) => void;
    onChange?: (value: string) => void;
    onEnter?: (value: string) => void;
    logTypes?: LogType[];
    onSchemaSuggest?: (context: SchemaSuggestContext) => Array<{ label: string; insertText: string }> | null | undefined;
}

interface Handle {
    updateConfig: (newConfig: Partial<Config>) => void;
}

// Tokens whose keyword should be inserted with a '(' suffix
const PAREN_SUFFIX_TOKENS = new Set([
    SearchQueryLexer.SPAN_NEAR,
    SearchQueryLexer.NOTIN,
    SearchQueryLexer.IN,
    SearchQueryLexer.SUM,
    SearchQueryLexer.SD,
    SearchQueryLexer.AVG,
    SearchQueryLexer.MIN,
    SearchQueryLexer.MAX,
    SearchQueryLexer.DISTINCT,
    SearchQueryLexer.COUNT_DISTINCT,
    SearchQueryLexer.COUNT,
    SearchQueryLexer.ISEMPTY,
    SearchQueryLexer.ISNOTEMPTY,
    SearchQueryLexer.ISPRIVATEIP,
    SearchQueryLexer.ISPUBLICIP,
    SearchQueryLexer.ISTHREATIP,
    SearchQueryLexer.ISSAFEIP,
    SearchQueryLexer.ISTHREATDOMAIN,
    SearchQueryLexer.ISTHREATIPORDOMAIN,
    SearchQueryLexer.ISSAFEDOMAIN,
    SearchQueryLexer.ISTHREATURI,
    SearchQueryLexer.ISSAFEURI,
    SearchQueryLexer.ALLCHILD,
    SearchQueryLexer.ANYCHILD,
    SearchQueryLexer.INDICATOR_CATEGORIES,
    SearchQueryLexer.PERCENTILE,
    SearchQueryLexer.STATS,
    SearchQueryLexer.TOPHITS,
    SearchQueryLexer.EWMA,
    SearchQueryLexer.TOP,
    SearchQueryLexer.RANGE,
    SearchQueryLexer.PERCENTS,
    SearchQueryLexer.INCLUDE,
    SearchQueryLexer.EXCLUDE,
    SearchQueryLexer.WITH,
]);

// Tokens whose keyword should be inserted with a ' ' suffix
const SPACE_SUFFIX_TOKENS = new Set([
    SearchQueryLexer.AND,
    SearchQueryLexer.OR,
    SearchQueryLexer.NOT,
    SearchQueryLexer.GROUPBY,
    SearchQueryLexer.HAVING,
    SearchQueryLexer.TIMESLICE,
    SearchQueryLexer.HISTO,
    SearchQueryLexer.ORDERBY,
    SearchQueryLexer.LIMIT,
    SearchQueryLexer.FROM,
    SearchQueryLexer.PARSE,
    SearchQueryLexer.NODROP,
    SearchQueryLexer.EXPORT,
    SearchQueryLexer.AS,
    SearchQueryLexer.SORT,
    SearchQueryLexer.INTERVAL,
]);

class CustomErrorListener implements ANTLRErrorListener {
    onError: any;
    errors: any[];

    constructor(onError) {
        this.onError = onError;
        this.errors = [];
    }
    reportAmbiguity(): void {}
    reportAttemptingFullContext(): void {}
    reportContextSensitivity(): void {}

    syntaxError(recognizer, offendingSymbol, line, column, msg, err) {
        this.onError({ line, column, msg });
        this.errors.push({ line, column, msg });
    }
}

function getCaretTokenIndex(tokenStream: CommonTokenStream, text: string, position: { lineNumber: number; column: number }): number {
    const lines = text.split('\n');
    let caretOffset = 0;
    for (let i = 0; i < position.lineNumber - 1; i++) {
        caretOffset += lines[i].length + 1;
    }
    caretOffset += position.column - 1;

    const tokens = tokenStream.tokens;
    let tokenIndex = 0;
    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        if (t.start <= caretOffset) {
            tokenIndex = i;
        } else {
            break;
        }
    }
    return tokenIndex;
}

function getActiveLogType(text: string, logTypes: LogType[]): LogType | undefined {
    const match = text.match(/logtype\s*=\s*"?([^"\s|&,)]+)"?/i);
    if (!match) { return undefined; }
    const name = match[1];
    return logTypes.find(lt => lt.name === name);
}

function getActiveFieldName(tokens: any[], caretIndex: number): string | null {
    const operatorTypes = new Set([
        SearchQueryLexer.EQ, SearchQueryLexer.NEQ,
        SearchQueryLexer.GT, SearchQueryLexer.LT,
        SearchQueryLexer.GTE, SearchQueryLexer.LTE,
        SearchQueryLexer.CONTAINS, SearchQueryLexer.EQUALS, SearchQueryLexer.LIKE,
    ]);

    for (let i = caretIndex - 1; i >= 0; i--) {
        const t = tokens[i];
        if (!t || t.type === SearchQueryLexer.SPACE) { continue; }
        if (operatorTypes.has(t.type)) {
            for (let j = i - 1; j >= 0; j--) {
                if (tokens[j].type !== SearchQueryLexer.SPACE) {
                    return tokens[j].text || null;
                }
            }
        }
    }
    return null;
}

export function registerLanguage(monacoEditor, instance, config: Config): Handle {
    let configObj = config;

    const decorationCollection = instance.createDecorationsCollection();

    monacoEditor.languages.register({ id: "logs-parser" });

    class TrivialState implements monacoEditor.languages.IState {
        clone(): monacoEditor.languages.IState { return new TrivialState(); }
        equals(other: monacoEditor.languages.IState): boolean { return other instanceof TrivialState; }
    }

    function createDecorationsFromErrors(errors, length) {
        return errors.map(err => ({
            range: new monacoEditor.Range(err.line, err.column + 1, err.line, length + 1),
            options: { inlineClassName: "syntax-error-highlight" }
        }));
    }

    monacoEditor.languages.setTokensProvider("logs-parser", {
        getInitialState: () => new TrivialState(),
        tokenize: (line: string, state) => {
            const inputStream = CharStream.fromString(line);
            const lexer = new SearchQueryLexer(inputStream);
            const tokens = [];

            for (let t = lexer.nextToken(); t.type !== -1; t = lexer.nextToken()) {
                tokens.push({
                    startIndex: t.column ?? 0,
                    scopes: lexer.vocabulary.getDisplayName(t.type),
                });
            }

            return { endState: state ?? new TrivialState(), tokens };
        }
    });

    monacoEditor.languages.registerCompletionItemProvider("logs-parser", {
        triggerCharacters: [' ', '=', '"', ',', '('],
        provideCompletionItems: (model, position) => {
            const text = model.getValue();
            const inputStream = CharStream.fromString(text);
            const lexer = new SearchQueryLexer(inputStream);
            const tokenStream = new CommonTokenStream(lexer);
            const parser = new SearchQueryParser(tokenStream);

            parser.removeErrorListeners();
            lexer.removeErrorListeners();

            const listener = new CustomErrorListener(err => configObj.handleError(err));
            parser.addErrorListener(listener);

            parser.searchQuery();
            tokenStream.fill();

            const caretIndex = getCaretTokenIndex(tokenStream, text, position);

            const core = new CodeCompletionCore(parser);
            core.ignoredTokens = new Set([SearchQueryLexer.SPACE, SearchQueryLexer.END]);
            core.preferredRules = new Set([
                SearchQueryParser.RULE_logTypeValue,
                SearchQueryParser.RULE_fieldNameOptions,
                SearchQueryParser.RULE_partitionValue,
            ]);

            const candidates = core.collectCandidates(caretIndex);
            const logTypes: LogType[] = configObj.logTypes || [];
            const suggestions: any[] = [];

            // Preferred rule completions (schema-based)
            for (const [ruleIndex, ruleData] of candidates.rules) {
                const ruleList: number[] = ruleData.ruleList;
                const activeLogType = getActiveLogType(text, logTypes);

                // Give consumer first chance to provide suggestions for this rule
                if (configObj.onSchemaSuggest) {
                    const custom = configObj.onSchemaSuggest({ rule: ruleIndex, ruleList, activeLogType, logTypes });
                    if (custom != null) {
                        for (const item of custom) {
                            suggestions.push({
                                label: item.label,
                                kind: monacoEditor.languages.CompletionItemKind.Field,
                                insertText: item.insertText,
                                command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                            });
                        }
                        continue;
                    }
                }

                // Default fallback behaviour
                if (ruleIndex === SearchQueryParser.RULE_logTypeValue) {
                    for (const lt of logTypes) {
                        suggestions.push({
                            label: lt.name,
                            kind: monacoEditor.languages.CompletionItemKind.Value,
                            insertText: '"' + lt.name + '"',
                            command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                        });
                    }
                } else if (ruleIndex === SearchQueryParser.RULE_fieldNameOptions) {
                    if (activeLogType) {
                        for (const field of activeLogType.fields) {
                            suggestions.push({
                                label: field.name,
                                kind: monacoEditor.languages.CompletionItemKind.Field,
                                insertText: field.name,
                                command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                            });
                        }
                    }
                } else if (ruleIndex === SearchQueryParser.RULE_partitionValue) {
                    if (activeLogType && activeLogType.indexPartitions) {
                        for (const partition of activeLogType.indexPartitions) {
                            suggestions.push({
                                label: partition,
                                kind: monacoEditor.languages.CompletionItemKind.Value,
                                insertText: '"' + partition + '"',
                                command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                            });
                        }
                    }
                }
            }

            // Token keyword completions
            for (const [tokenType] of candidates.tokens) {
                const tType = Number(tokenType);

                // When a string value token is expected, inject possibleValues if the field has them
                if (tType === SearchQueryLexer.VAL) {
                    const activeLogType = getActiveLogType(text, logTypes);
                    if (activeLogType) {
                        const fieldName = getActiveFieldName(tokenStream.tokens, caretIndex);
                        if (fieldName) {
                            const field = activeLogType.fields.find(f => f.name === fieldName);
                            if (field && field.possibleValues && field.possibleValues.length) {
                                for (const pv of field.possibleValues) {
                                    const val = typeof pv === 'object' ? pv.value : pv;
                                    suggestions.push({
                                        label: val,
                                        kind: monacoEditor.languages.CompletionItemKind.Value,
                                        insertText: '"' + val + '"',
                                        command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                                    });
                                }
                                continue; // possibleValues shown — skip the raw VAL token entry
                            }
                        }
                    }
                    // No possibleValues — show " as a hint to start typing a string
                    suggestions.push({
                        label: '"',
                        kind: monacoEditor.languages.CompletionItemKind.Value,
                        insertText: '"',
                        command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                    });
                    continue;
                }

                let label = lexer.vocabulary.getDisplayName(tType);

                if (label[0] === "'" && label[label.length - 1] === "'") {
                    label = label.substring(1, label.length - 1);
                }

                let insertText = label.toLowerCase();

                if (PAREN_SUFFIX_TOKENS.has(tType)) {
                    insertText += '(';
                } else if (SPACE_SUFFIX_TOKENS.has(tType)) {
                    insertText += ' ';
                }

                suggestions.push({
                    label: label.toLowerCase(),
                    kind: monacoEditor.languages.CompletionItemKind.Keyword,
                    insertText,
                    command: { id: 'editor.action.triggerSuggest', title: 'Reopen Suggestions' }
                });
            }

            const decorations = createDecorationsFromErrors(listener.errors, text.length);
            decorationCollection.set(decorations);

            return { suggestions };
        }
    });

    instance.onDidChangeModelContent(() => {
        if (configObj.onChange) {
            configObj.onChange(instance.getValue());
        }
    });

    instance.onKeyDown((e) => {
        if (e.keyCode === monacoEditor.KeyCode.Enter && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey) {
            if (configObj.onEnter) {
                configObj.onEnter(instance.getValue());
            }
        }
    });

    return {
        updateConfig: (newConfig: Partial<Config>) => {
            configObj = Object.assign({}, configObj, newConfig);
        }
    };
}
