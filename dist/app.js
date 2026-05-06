Lyte.Router.registerRoute('index',{
	beforeModel: function() {
		this.transitionTo('main.dashboard');
	}
});

Lyte.Router.registerRoute('main',{
	renderTemplate : function(){
		return {outlet : "#outlet",component : "dashboard-page"};
	}
});

Lyte.Router.registerRoute('main.dashboard',{
	renderTemplate : function(){
		return {outlet : "#inner-outlet",component : "data-comp"};
	}
});

Lyte.Router.registerRoute('main.pipeline',{
	renderTemplate : function(){
		return {outlet : "#inner-outlet",component : "pipeline-content"};
	}
});


Lyte.Component.register("dashboard-page", {
_template:"<template tag-name=\"dashboard-page\"> <nav-bar></nav-bar> <div id=\"inner-outlet\"></div> </template>\n<style>@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');\n\nbody{\n    background-color: #F6FAFE;\n    font-family: \"Inter\", sans-serif;\n}\n\np,h1,h2,h3{\n    margin: 5px;\n}\n\ndashboard-page nav-bar .search{\n    display: none;\n}\n\npopup-overlay {\n    display: none;\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.5);\n    z-index: 9999;\n    justify-content: center;\n    align-items: center;\n}\n\n#note-popup.active {\n    display: flex;\n}\n\n.popup-box {\n    background: #ffffff;\n    width: 440px;\n    max-height: 90vh;\n    border-radius: 16px;\n    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);\n    overflow-y: auto;\n    animation: popupIn 0.3s ease;\n}\n\n@keyframes popupIn {\n    from { opacity: 0; transform: scale(0.9) translateY(20px); }\n    to { opacity: 1; transform: scale(1) translateY(0); }\n}\n\n.popup-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 20px 25px;\n    border-bottom: 1px solid #eaeef2;\n}\n\n.popup-header h3 {\n    font-size: 20px;\n    color: rgba(0, 52, 102, 1);\n    margin: 0;\n}\n\n.popup-close {\n    font-size: 28px;\n    color: rgba(66, 71, 80, 1);\n    cursor: pointer;\n    transition: color 0.2s;\n}\n\n.popup-close:hover {\n    color: rgb(229, 62, 62);\n}\n\n.popup-body {\n    padding: 25px;\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n}\n\n.popup-body label {\n    font-size: 14px;\n    font-weight: 600;\n    color: rgba(66, 71, 80, 1);\n}\n\n.popup-body input,\n.popup-body select,\n.popup-body textarea {\n    width: 100%;\n    padding: 10px 14px;\n    border: 1.5px solid #dfe3e7;\n    border-radius: 8px;\n    font-size: 15px;\n    font-family: \"Inter\", sans-serif;\n    color: #171c1f;\n    background: #f9fafb;\n    outline: none;\n    transition: border-color 0.2s;\n}\n\n.popup-body input:focus,\n.popup-body select:focus,\n.popup-body textarea:focus {\n    border-color: rgba(0, 52, 102, 1);\n    background: #ffffff;\n}\n\n.popup-body textarea {\n    resize: vertical;\n}\n\n.popup-submit {\n    margin-top: 8px;\n    padding: 12px;\n    background: linear-gradient(#04386B, #184a81);\n    color: white;\n    border: none;\n    border-radius: 10px;\n    font-size: 16px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    font-family: \"Inter\", sans-serif;\n}\n\n.popup-submit:hover {\n    background: linear-gradient(#184a81, #04386B);\n    transform: translateY(-1px);\n    box-shadow: 0 4px 12px rgba(0, 52, 102, 0.3);\n}\n</style>",
_dynamicNodes : [{"type":"componentDynamic","position":[1]}],

	data : function(){
		return {}		
	},
	actions : {
	},
	methods : {
	}
});
Lyte.Component.register("data-comp", {
_template:"<template tag-name=\"data-comp\"> <div class=\"left-comp\"> <div class=\"logo\"> <div class=\"logo-img\"> <img src=\"/components/images/logo.jpg\" alt=\"Logo Image\" class=\"logo-pic\"> </div> <div class=\"logo-name\"> <h1 class=\"name\">Alexandra Vane</h1> <div class=\"details\"> <p class=\"position\">Chief Strategy Officer at Neotech Global</p> <lyte-button class=\"edit-btn\">HIGH VALUE</lyte-button> </div> </div> </div> <div class=\"contact\"> <lyte-button class=\"email-btn\" id=\"emailBtn\"> <i class=\"fa-regular fa-envelope\"></i><span>Email</span> </lyte-button> <lyte-button class=\"note-btn\" id=\"new-note-btn\" onclick=\"{{action('openNotePopup')}}\"> <i class=\"fa-solid fa-plus\"></i> <span>New Note</span> </lyte-button> </div> </div> <div class=\"right-comp\"> <div class=\"left-content\"> <div class=\"metadata\"> <p> CONTACT METADATA</p> <template is=\"for\" items=\"{{metaData}}\" item=\"Data\"> <div> <p class=\"label\">{{Data.label}}</p> <p class=\"value\">{{Data.value}}</p> </div> </template> <div> <p class=\"label\">Relationship Manager</p> <div class=\"rm-img\"> <img src=\"/components/images/manager.jpg\" alt=\"Relationship Manager\" class=\"rm-pic\"> <p class=\"value\">Marcus Chen</p> </div> </div> </div> <div class=\"social\"> <p>SOCIAL PRESENCE</p> <div class=\"icons\"> <div><i class=\"fa-solid fa-link\"></i></div> <div><i class=\"fa-solid fa-earth-asia\"></i></div> <div><i class=\"fa-solid fa-briefcase\"></i></div> </div> </div> </div> <div class=\"right-content\"> <div class=\"right-top\"> <div class=\"right-top-top\"> <div class=\"deals\">Associated Deals</div> <div class=\"nextPage\"><link-to lt-prop-route=\"main.pipeline\">View All Pipeline</link-to></div> </div> <div class=\"right-top-bottom\"> <div class=\"cloud\"> <div class=\"cloud-item\"> <div class=\"nego\"> <p>NEGOTIATION</p> </div> <div class=\"money\"> <p>$1.2M</p> </div> </div> <div class=\"cloud-item1\"> <p class=\"scale\">Cloud Infrastructure Scale-up</p> <p class=\"date\">Expected Close: Oct 24, 2024</p> </div> </div> <div class=\"global\"> <div class=\"global-item\"> <div class=\"discover\">DISCOVERY</div> <div class=\"money\">$450k</div> </div> <div class=\"global-item1\"> <p class=\"scale\">Global Security Audit Phase II </p> <p class=\"date\">Expected Close: Dec 12, 2024</p> </div> </div> </div> </div> <div class=\"right-bottom\"> <div class=\"timeline-header\"> <h2 class=\"timeline-title\">Communication Timeline</h2> <lyte-button class=\"sort-btn\" onclick=\"{{action('sortTimeline')}}\" title=\"Sort by Date\"> <i class=\"{{sortIcon}}\"></i> </lyte-button> </div> <div class=\"timeline-list\" id=\"timelineList\"> <template is=\"for\" items=\"{{entries}}\" item=\"entry\" index=\"idx\"> <div class=\"timeline-entry\" data-date=\"{{entry.dataDate}}\"> <div class=\"entry-icon {{entry.iconClass}}\"> <i class=\"{{entry.icon}}\"></i> </div> <div class=\"entry-content\"> <div class=\"entry-top\"> <h3 class=\"entry-title\">{{entry.title}}</h3> <span class=\"entry-date\">{{entry.date}}</span> </div> <template is=\"if\" value=\"{{entry.quote}}\"> <template case=\"true\"> <p class=\"entry-desc entry-quote\">{{entry.desc}}</p> </template> <template case=\"false\"> <p class=\"entry-desc\">{{entry.desc}}</p> </template> </template> <template is=\"if\" value=\"{{entry.tags.length}}\"> <template case=\"true\"> <div class=\"entry-tags\"> <template is=\"for\" items=\"{{entry.tags}}\" item=\"tag\" index=\"tidx\"> <span class=\"tag\">{{tag}}</span> </template> </div> </template> </template> <template is=\"if\" value=\"{{entry.people}}\"> <template case=\"true\"> <div class=\"entry-people\"> <div class=\"people-avatars\"> <img src=\"/components/images/profile.jpg\" alt=\"Person\" class=\"avatar\"> <img src=\"/components/images/manager.jpg\" alt=\"Person\" class=\"avatar avatar-overlap\"> </div> <span class=\"people-names\">{{entry.people.names}}</span> </div> </template> </template> </div> </div> </template> </div> <template is=\"if\" value=\"{{isLoading}}\"> <template case=\"true\"> <lyte-button class=\"load-more-btn\" disabled=\"\"> <span class=\"loader\"></span> Loading... </lyte-button> </template> <template case=\"false\"> <lyte-button class=\"load-more-btn\" onclick=\"{{action('loadMore')}}\">Load Older Activities</lyte-button> </template> </template> </div> </div> </div> <popup-overlay></popup-overlay> </template>\n<style>.right-comp {\n    height: auto;\n    padding: 40px;\n    border-radius: 8px;\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n}\n\n.left-content {\n    width: 20%;\n    display: flex;\n    flex-direction: column;\n    gap: 20px;\n}\n\n.metadata {\n    height: auto;\n    background-color: #f0f4f8;\n    display: flex;\n    flex-direction: column;\n    gap: 25px;\n    padding: 20px;\n    border-radius: 8px;\n    color: rgba(66, 71, 80, 1);\n}\n\n.metadata div {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n}\n\n.label {\n    width: 165px;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    font-size: 15px;\n    font-weight: 500;\n    color: rgba(66, 71, 80, 1);\n}\n\n.value {\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    font-size: 17px !important;\n    font-weight: 400;\n    color: black;\n}\n\n.metadata div .rm-img {\n    height: auto;\n    border-radius: 8px;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n}\n\n.rm-pic {\n    width: 30px;\n    height: 30px;\n    border-radius: 50%;\n}\n\n.social {\n    height: auto;\n    background-color: #ffffff;\n    border: 1px solid rgba(0, 52, 102, 0.05);\n    display: flex;\n    flex-direction: column;\n    gap: 25px;\n    padding: 20px;\n    border-radius: 8px;\n    color: rgba(66, 71, 80, 1);\n}\n\n.social p {\n    width: 180px;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    font-size: 15px;\n}\n\n.icons {\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    align-items: center;\n    padding: 10px;\n    border-radius: 8px;\n}\n\n.fa-plus {\n    color: #ffff;\n}\n\n.icons div {\n    background-color: rgba(0, 52, 102, 0.05);\n    padding: 10px;\n    border-radius: 8px;\n    cursor: pointer;\n    font-size: 20px;\n}\n\n.icons i {\n    color: rgba(0, 52, 102, 1);\n}\n\n.right-content {\n    width: 75%;\n    display: flex;\n    flex-direction: column;\n    gap: 20px;\n    padding: 20px;\n    border-radius: 8px;\n}\n\n.right-top {\n    width: 100%;\n    height: auto;\n    padding: 20px;\n    border-radius: 8px;\n    display: flex;\n    flex-direction: column;\n}\n\n.right-top-top {\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    align-items: center;\n    justify-content: space-between;\n}\n\n.deals {\n    font-size: 22px;\n    font-weight: 600;\n    color: rgba(66, 71, 80, 1);\n    width: 250px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.nextPage {\n    font-size: 16px;\n    font-weight: 500;\n    color: #003466;\n    width: 200px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\na {\n    text-decoration: none;\n    color: #003466;\n}\n\n.right-top-bottom {\n    height: auto;\n    padding: 20px;\n    border-radius: 8px;\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    justify-content: space-between;\n}\n\n.cloud,\n.global {\n    width: 50%;\n    height: 200px;\n    background-color: #ffffff;\n    display: flex;\n    flex-direction: column;\n    gap: 20px;\n    padding: 20px;\n    border-radius: 8px;\n}\n\n.cloud-item,\n.global-item {\n    height: auto;\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    align-items: center;\n    padding: 10px;\n    border-radius: 8px;\n    justify-content: space-between;\n}\n\n.nego {\n    width: 120px;\n    height: 30px;\n    font-size: 12px !important;\n    color: black;\n    padding: 8px;\n    background-color: rgba(208, 225, 251, 1);\n    border-radius: 20px;\n    text-align: center;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.discover {\n    width: 120px;\n    height: 30px;\n    font-size: 12px;\n    color: black;\n    padding: 8px;\n    background-color: rgba(223, 227, 231, 1);\n    border-radius: 20px;\n    text-align: center;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n\n}\n\n.money {\n    font-size: 25px;\n    font-weight: 900;\n    color: rgba(0, 52, 102, 1);\n    width: 100px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.scale {\n    width: 280px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    font-size: 20px;\n}\n\n.cloud-item1,\n.global-item1 {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n}\n\n.date {\n    width: 250px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    color: rgba(66, 71, 80, 1);\n}\n\n.right-bottom {\n    width: 100%;\n    padding: 20px;\n}\n\n.fa-regular.fa-envelope {\n    color: rgba(0, 52, 102, 1);\n    font-size: 18px;\n}\n\n.timeline-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    margin-bottom: 25px;\n}\n\n.timeline-title {\n    width: 260px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    font-size: 22px;\n    font-weight: 600;\n    color: #1a1a1a;\n}\n\n.sort-btn {\n    background: white;\n    border: none;\n    cursor: pointer;\n    font-size: 18px;\n    color: rgba(66, 71, 80, 1);\n    padding: 8px;\n    border-radius: 6px;\n    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);\n    transition: background 0.2s;\n}\n\n.sort-btn:hover {\n    background-color: #e8edf2;\n}\n\n.timeline-list {\n    display: flex;\n    flex-direction: column;\n    gap: 0;\n    position: relative;\n}\n\n.timeline-entry {\n    display: flex;\n    flex-direction: row;\n    gap: 16px;\n    padding: 20px;\n    background: #f8fbff;\n    border-radius: 10px;\n    position: relative;\n}\n\n.timeline-entry:not(:first-child)::before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: 42px;\n    width: 2px;\n    height: 20px;\n    background-color: #d0d6de;\n    z-index: 0;\n}\n\n.timeline-entry:not(:last-child)::after {\n    content: '';\n    position: absolute;\n    bottom: 0;\n    left: 42px;\n    width: 2px;\n    height: calc(100% - 64px);\n    background-color: #d0d6de;\n    z-index: 0;\n}\n\n.entry-icon {\n    width: 44px;\n    height: 44px;\n    min-width: 44px;\n    border-radius: 10px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 18px;\n    position: relative;\n    z-index: 1;\n    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);\n}\n\n.email-icon {\n    background-color: #ffffff;\n    color: #003466;\n}\n\n.call-icon {\n    background-color: #ffffff;\n    color: #555;\n}\n\n.note-icon {\n    background-color: #ffffff;\n    color: black;\n}\n\n.entry-content {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    background-color: #ffffff;\n    padding: 25px;\n}\n\n.entry-top {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n}\n\n.entry-title {\n    flex: 1;\n    min-width: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    font-size: 20px;\n    font-weight: 600;\n    color: #1a1a1a;\n}\n\n.entry-date {\n    font-size: 14px;\n    flex-shrink: 0;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    color: rgba(66, 71, 80, 1);\n    white-space: nowrap;\n}\n\n.entry-desc {\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    font-size: 16px;\n    color: #444;\n    line-height: 1.5;\n}\n\n.entry-quote {\n    font-style: italic;\n    color: #555;\n}\n\n.entry-tags {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 8px;\n    margin-top: 4px;\n}\n\n.tag {\n    max-width: 150px;\n    font-size: 12px;\n    padding: 5px 14px;\n    background-color: #e8edf2;\n    color: #333;\n    font-weight: 500;\n    border: 1px solid #d0d6de;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.entry-people {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    margin-top: 4px;\n}\n\n.people-avatars {\n    display: flex;\n}\n\n.avatar {\n    width: 30px;\n    height: 30px;\n    border-radius: 50%;\n    border: 2px solid #fff;\n    object-fit: cover;\n}\n\n.avatar-overlap {\n    margin-left: -10px;\n}\n\n.people-names {\n    font-size: 13px;\n    color: #555;\n}\n\n.load-more-btn {\n    width: 250px;\n    display: block;\n    margin: auto;\n    padding: 10px 28px;\n    font-size: 14px;\n    font-weight: 600;\n    color: #333;\n    background-color: #fff;\n    border: 1px solid #d0d6de;\n    border-radius: 8px;\n    cursor: pointer;\n    transition: background 0.2s;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    text-align: center;\n}\n\n.load-more-btn:hover {\n    background-color: #edf1f5;\n}\n\n.load-more-btn:disabled {\n    cursor: not-allowed;\n    opacity: 0.7;\n}\n\n.loader {\n    display: inline-block;\n    width: 16px;\n    height: 16px;\n    border: 2.5px solid #d0d6de;\n    border-top: 2.5px solid #003466;\n    border-radius: 50%;\n    animation: spin 0.8s linear infinite;\n    vertical-align: middle;\n    margin-right: 6px;\n}\n\n@keyframes spin {\n    0% {\n        transform: rotate(0deg);\n    }\n\n    100% {\n        transform: rotate(360deg);\n    }\n}\n\n.left-comp {\n    height: 175px;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n    justify-content: space-between;\n    font-family: \"Inter\", sans-serif;\n}\n\n.logo {\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    align-items: center;\n    padding: 10px;\n}\n\n.logo-pic {\n    width: 150px;\n    height: 150px;\n}\n\n.logo-name {\n    display: flex;\n    flex-direction: column;\n    gap: 5px;\n    align-items: flex-start;\n}\n\n.name {\n    width: 350px;\n    font-size: 35px;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    margin: 0;\n}\n\n.position {\n    width: 350px;\n    font-size: 18px;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n}\n\n.details {\n    font-size: 18px;\n    color: rgba(66, 71, 80, 1);\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n}\n\n.edit-btn {\n    width: 100px;\n    height: 30px;\n    background-color: rgba(133, 248, 196, 1);\n    color: black;\n    font-size: 13px;\n    border: none;\n    cursor: pointer;\n    padding: 5px;\n    border-radius: 20px;\n    font-weight: 600;\n    overflow: hidden;\n    white-space: nowrap;\n    text-overflow: ellipsis;\n    text-align: center;\n}\n\n.contact {\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    align-items: center;\n    padding: 25px;\n}\n\n.email-btn {\n    width: 120px;\n    height: 45px;\n    font-size: 16px;\n    color: rgba(0, 52, 102, 1);\n    background-color: #ffffff;\n    border: 1.5px solid #dfe3e7;\n    padding: 8px 16px;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n    justify-content: center;\n    border-radius: 10px;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    font-family: \"Inter\", sans-serif;\n    font-weight: 500;\n}\n\n.email-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 4px 12px rgba(0, 52, 102, 0.2);\n}\n\n.email-btn i {\n    font-size: 18px;\n    color: rgba(0, 52, 102, 1);\n}\n\n.note-btn {\n    width: 170px;\n    height: 45px;\n    font-size: 16px;\n    color: white;\n    background: linear-gradient(#04386B, #184a81);\n    border: none;\n    padding: 8px 16px;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n    justify-content: center;\n    border-radius: 10px;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    font-family: \"Inter\", sans-serif;\n    font-weight: 600;\n}\n\n.lyteDefaultBtn{\n    display: none;\n}\n\n.note-btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 4px 12px rgba(0, 52, 102, 0.4);\n}\n\n.note-btn i {\n    color: #ffffff;\n    font-size: 16px;\n}\n\n@media (max-width: 1024px) {\n    .left-comp {\n        flex-direction: column;\n        height: auto;\n        align-items: flex-start;\n        padding: 15px;\n    }\n\n    .logo-pic {\n        width: 100px;\n        height: 100px;\n    }\n\n    .name {\n        width: auto;\n        font-size: 28px;\n    }\n\n    .position {\n        width: auto;\n        font-size: 16px;\n    }\n\n    .right-comp {\n        padding: 20px;\n    }\n\n    .left-content {\n        width: 30%;\n    }\n\n    .right-content {\n        width: 70%;\n    }\n\n    .right-top-bottom {\n        flex-direction: column;\n    }\n\n    .cloud,\n    .global {\n        width: 100%;\n    }\n\n    .timeline-title {\n        font-size: 18px;\n        width: auto;\n    }\n\n    .entry-title {\n        font-size: 17px;\n    }\n\n    .entry-content {\n        padding: 15px;\n    }\n\n    .deals {\n        font-size: 18px;\n        width: auto;\n    }\n\n    .scale {\n        width: auto;\n        font-size: 17px;\n    }\n\n    .money {\n        font-size: 22px;\n        width: auto;\n    }\n}\n\n@media (max-width: 768px) {\n    .left-comp {\n        padding: 10px;\n        gap: 15px;\n    }\n\n    .logo {\n        flex-direction: column;\n        align-items: flex-start;\n        gap: 10px;\n    }\n\n    .logo-pic {\n        width: 80px;\n        height: 80px;\n    }\n\n    .name {\n        font-size: 22px;\n    }\n\n    .position {\n        font-size: 14px;\n    }\n\n    .contact {\n        flex-direction: column;\n        padding: 10px;\n        gap: 10px;\n        width: 100%;\n    }\n\n    .email-btn,\n    .note-btn {\n        width: 100%;\n    }\n\n    .right-comp {\n        flex-direction: column;\n        padding: 10px;\n    }\n\n    .left-content {\n        width: 100%;\n    }\n\n    .right-content {\n        width: 100%;\n        padding: 10px;\n    }\n\n    .right-top-bottom {\n        flex-direction: column;\n        padding: 10px;\n    }\n\n    .cloud,\n    .global {\n        width: 100%;\n        height: auto;\n    }\n\n    .timeline-entry {\n        gap: 10px;\n        padding: 10px;\n    }\n\n    .entry-top {\n        flex-direction: column;\n        align-items: flex-start;\n        gap: 5px;\n    }\n\n    .entry-title {\n        font-size: 16px;\n    }\n\n    .entry-desc {\n        font-size: 14px;\n    }\n\n    .entry-content {\n        padding: 12px;\n    }\n\n    .load-more-btn {\n        width: 100%;\n    }\n\n    .label {\n        width: auto;\n    }\n\n    .metadata {\n        padding: 15px;\n    }\n}</style>",
_dynamicNodes : [{"type":"componentDynamic","position":[1,1,3,3,3]},{"type":"componentDynamic","position":[1,3,1]},{"type":"attr","position":[1,3,3]},{"type":"componentDynamic","position":[1,3,3]},{"type":"attr","position":[3,1,1,3]},{"type":"for","position":[3,1,1,3],"dynamicNodes":[{"type":"text","position":[1,1,0]},{"type":"text","position":[1,3,0]}]},{"type":"componentDynamic","position":[3,3,1,1,3,0]},{"type":"attr","position":[3,3,3,1,3]},{"type":"attr","position":[3,3,3,1,3,1]},{"type":"componentDynamic","position":[3,3,3,1,3]},{"type":"attr","position":[3,3,3,3,1]},{"type":"for","position":[3,3,3,3,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1]},{"type":"attr","position":[1,1,1]},{"type":"text","position":[1,3,1,1,0]},{"type":"text","position":[1,3,1,3,0]},{"type":"attr","position":[1,3,3]},{"type":"if","position":[1,3,3],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}},{"type":"attr","position":[1,3,5]},{"type":"if","position":[1,3,5],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1,1],"caseName":"true"},{"type":"for","position":[1,1],"dynamicNodes":[{"type":"text","position":[1,0]}],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,3,7]},{"type":"if","position":[1,3,7],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,3,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}]},{"type":"attr","position":[3,3,3,5]},{"type":"if","position":[3,3,3,5],"cases":{"true":{"dynamicNodes":[{"type":"componentDynamic","position":[1],"caseName":"true"}]},"false":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"false"},{"type":"componentDynamic","position":[1],"caseName":"false"}]}},"default":{},"_dChild":{"true":{},"false":{}}},{"type":"componentDynamic","position":[5]}],
_observedAttributes :["sortAsc","sortIcon","loadCount","isLoading","entries","dummyData","metaData"],
_observedAttributesType :["boolean","string","number","boolean","array","array","array"],

	data: function () {
		return {
			sortAsc: Lyte.attr('boolean', { default: false }),
			sortIcon: Lyte.attr('string', { default: 'fa-solid fa-arrow-down-wide-short' }),
			loadCount: Lyte.attr('number', { default: 0 }),
			isLoading: Lyte.attr('boolean', { default: false }),
			entries: Lyte.attr('array', {
				default: [
					{
						icon: 'fa-regular fa-envelope',
						iconClass: 'email-icon',
						title: 'Follow-up: Q4 Strategy Review',
						date: 'Yesterday, 2:45 PM',
						dataDate: '2024-10-22T14:45:00',
						desc: 'Alexandra expressed interest in expanding the scope of the infrastructure project to include the EMEA region. Need to draft a revised proposal by Friday.',
						tags: ['Email Outbound', 'Project: CloudScale'],
						quote: false,
						people: null
					},
					{
						icon: 'fa-solid fa-phone',
						iconClass: 'call-icon',
						title: 'Inbound Discovery Call',
						date: 'Oct 18, 10:15 AM',
						dataDate: '2024-10-18T10:15:00',
						desc: '"We are looking for a partner who can manage the transition without downtime. Reliability is our #1 KPI."',
						tags: [],
						quote: true,
						people: { names: 'Alexandra & Marcus (14 mins)' }
					},
					{
						icon: 'fa-regular fa-file-lines',
						iconClass: 'note-icon',
						title: 'Private Note: Budget Sensitivity',
						date: 'Oct 15, 4:00 PM',
						dataDate: '2024-10-15T16:00:00',
						desc: 'Budget approval is currently with the CFO. Alexandra is an advocate but we need to demonstrate clear ROI over 24 months to secure the signature.',
						tags: [],
						quote: false,
						people: null
					}
				]
			}),
			dummyData: Lyte.attr('array', {
				default: [
					{
						icon: 'fa-regular fa-envelope',
						iconClass: 'email-icon',
						title: 'Proposal Draft Sent',
						date: 'Oct 12, 3:30 PM',
						dataDate: '2024-10-12T15:30:00',
						desc: 'Sent the revised cloud migration proposal with updated pricing tiers and SLA terms to Alexandra for internal review.',
						tags: ['Email Outbound', 'Project: CloudScale'],
						quote: false,
						people: null
					},
					{
						icon: 'fa-solid fa-phone',
						iconClass: 'call-icon',
						title: 'Technical Requirements Call',
						date: 'Oct 10, 11:00 AM',
						dataDate: '2024-10-10T11:00:00',
						desc: '"We need at least 99.95% uptime guarantee and a dedicated support channel for the first 6 months."',
						tags: [],
						quote: true,
						people: { names: 'Alexandra & DevOps Lead (22 mins)' }
					},
					{
						icon: 'fa-regular fa-file-lines',
						iconClass: 'note-icon',
						title: 'Private Note: Competitor Intel',
						date: 'Oct 8, 5:15 PM',
						dataDate: '2024-10-08T17:15:00',
						desc: 'Neotech is also evaluating a proposal from Skyward Systems. Their pricing is aggressive but lacks the managed services layer we offer.',
						tags: [],
						quote: false,
						people: null
					},
					{
						icon: 'fa-regular fa-envelope',
						iconClass: 'email-icon',
						title: 'Meeting Recap: Kickoff Alignment',
						date: 'Oct 5, 9:00 AM',
						dataDate: '2024-10-05T09:00:00',
						desc: 'Shared meeting notes from the kickoff alignment session. Action items include finalizing the migration timeline and assigning workstream leads.',
						tags: ['Email Outbound', 'Internal'],
						quote: false,
						people: null
					},
					{
						icon: 'fa-solid fa-phone',
						iconClass: 'call-icon',
						title: 'Outbound Follow-up Call',
						date: 'Oct 2, 2:00 PM',
						dataDate: '2024-10-02T14:00:00',
						desc: '"Budget discussions are progressing. The CFO wants a phased rollout option before signing off."',
						tags: [],
						quote: true,
						people: { names: 'Marcus & Finance Team (18 mins)' }
					}
				]
			}),
			metaData: Lyte.attr('array', {
				default:[
					{
						label:'Email Address', value:'alexandra.v@neotach.com'
					},
					{
						label:'Phone Number', value:'+1 (555) 012-9984'
					},
					{
						label:'Location', value:'San Francisco, CA'
					},
					{
						label:'Timezone', value:'PST (UTC-8)'
					}
				]
			})
		}
	},
	actions: {
		openNotePopup: function () {
			var popupEl = this.$node.querySelector('popup-overlay');
			if (popupEl) {
					popupEl.component.setData('showPopup', true);
			}
		},
		sortTimeline: function () {
			var entries = this.get('entries');
			var sortAsc = this.get('sortAsc');
			var sorted = entries.slice().sort(function (a, b) {
				var dateA = new Date(a.dataDate);
				var dateB = new Date(b.dataDate);
				return sortAsc ? dateB - dateA : dateA - dateB;
			});
			this.setData('entries', sorted);
			this.setData('sortAsc', !sortAsc);
			this.setData('sortIcon', !sortAsc ? 'fa-solid fa-arrow-up-short-wide' : 'fa-solid fa-arrow-down-wide-short');
		},
		loadMore: function () {
			var self = this;
			self.setData('isLoading', true);
			setTimeout(function () {
				var dummyData = self.get('dummyData');
				for (var i = 0; i < dummyData.length; i++) {
					Lyte.arrayUtils(self.get('entries'), 'push', dummyData[i]);
				}
				self.setData('loadCount', self.get('loadCount') + 1);
				self.setData('isLoading', false);
			}, 1000);
		}
	},
	didRender: function () { },
	methods: {}
});

Lyte.Component.register("nav-bar", {
_template:"<template tag-name=\"nav-bar\"> <div class=\"header\"> <div class=\"heading\">Precision Curator</div> <div class=\"sub-headings\"> <lyte-nav class=\"nav-links\"> <template is=\"for\" items=\"{{navLinks}}\" item=\"link\"> <lyte-nav-item class=\"nav-item\"> <link-to lt-prop-route=\"{{link.route}}\">{{link.label}}</link-to> </lyte-nav-item> </template> </lyte-nav> </div> </div> <div class=\"head-last\"> <lyte-search type=\"text\" lt-prop-placeholder=\"Search pipeline...\" class=\"search\" oninput=\"{{action('searchByName',event)}}\"> </lyte-search> <i class=\"fa-regular fa-bell\"></i> <i class=\"fa-solid fa-gear\"></i> <img src=\"/components/images/profile.jpg\" alt=\"Profile\" class=\"pro-img\"> </div> </template>\n<style>@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');\n\nnav-bar{\n    height: 80px;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    flex-direction: row;\n    font-family: \"Inter\", sans-serif;\n    padding: 10px;\n}\n\n.header {\n    display: flex;\n    flex-direction: row;padding: 35px;\n    gap: 50px;\n    align-items: center;\n}\n\n.heading {\n    width: 210px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    font-size: 25px;\n    font-weight: 700;\n    color: #333;\n}\n\n.sub-heading {\n    width: 455px;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n}\n\nlyte-nav{\n    display: flex;\n    flex-direction: row;\n    background-color: transparent;\n    font-family: \"Inter\", sans-serif;\n}\n\nlyte-nav lyte-nav-item{\n    font-family: \"Inter\", sans-serif;\n    font-size: 16px;\n    color: rgba(66, 71, 80, 1);\n}\n\n.search {\n    width: 500px;\n    height: 40px;\n    font-size: 15px;\n    color: rgba(66, 71, 80, 1);\n    background-color: rgba(223, 227, 231, 1);\n    padding: 10px 20px;\n    border: none;\n    outline: none;\n    border-radius: 20px;\n    font-family: \"Inter\", sans-serif;\n}\n\n.nav-links lyte-nav-item, .nav-links lyte-nav-item a{\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    color: rgba(66, 71, 80, 1);\n}\n\n.nav-links lyte-nav-item:hover, .nav-links lyte-nav-item a:hover {\n    cursor: pointer;\n    color: #003466;\n    background-color: transparent;\n}\n\n.head-last i:hover, .head-last img:hover {\n    cursor: pointer;\n    color: #003466;\n}\n\n.head-last {\n    font-size: 20px;\n    font-weight: 500;\n    color: rgba(66, 71, 80, 1);\n    display: flex;\n    flex-direction: row;\n    gap: 45px;\n    align-items: center;\n}\n\n.pro-img {\n    width: 40px;\n    height: 40px;\n}\n\n.lyteInput.vertical[lt-prop-type=\"search\"] input, lyte-input[lt-prop-type=\"search\"] input {\n    background-color: transparent;\n    border: none;\n}\n\n.lyteInput.vertical[lt-prop-type=\"search\"] input, lyte-input[lt-prop-type=\"search\"] input ::placeholder {\n    color: rgba(66, 71, 80, 1);\n    border-bottom: none;\n}\n\n.lyteInput .lyteField {\n    border: none;\n    outline: none;\n}\n\nlyte-nav-item.lyteNavActive{\n    background: transparent;\n}\n\n.lyteInput.lyteInputFocus .lyteField {\n    border-bottom: none;\n}\n\n.lyteInput:hover .lyteField {\n    border-bottom: none;\n}\n\n.lyteInput input{\n    padding: 0%;\n}\n\n@media (max-width: 1024px) {\n    nav-bar {\n        height: auto;\n        flex-wrap: wrap;\n        padding: 10px 15px;\n        gap: 10px;\n    }\n\n    .header {\n        padding: 10px 15px;\n        gap: 20px;\n    }\n\n    .heading {\n        width: auto;\n        font-size: 20px;\n    }\n\n    .search {\n        width: 300px;\n    }\n\n    .head-last {\n        gap: 20px;\n    }\n}\n\n@media (max-width: 768px) {\n    nav-bar {\n        flex-direction: column;\n        height: auto;\n        padding: 10px;\n        gap: 10px;\n    }\n\n    .header {\n        width: 100%;\n        flex-direction: column;\n        padding: 10px;\n        gap: 10px;\n        align-items: flex-start;\n    }\n\n    .heading {\n        font-size: 18px;\n    }\n\n    lyte-nav {\n        flex-wrap: wrap;\n        gap: 5px;\n    }\n\n    lyte-nav lyte-nav-item {\n        font-size: 14px;\n    }\n\n    .head-last {\n        width: 100%;\n        gap: 15px;\n        justify-content: space-between;\n    }\n\n    .search {\n        width: 100%;\n        max-width: 250px;\n    }\n}</style>",
_dynamicNodes : [{"type":"attr","position":[1,3,1,1]},{"type":"for","position":[1,3,1,1],"dynamicNodes":[{"type":"attr","position":[1,1]},{"type":"text","position":[1,1,0]},{"type":"componentDynamic","position":[1,1]},{"type":"componentDynamic","position":[1]}]},{"type":"componentDynamic","position":[1,3,1]},{"type":"attr","position":[3,1]},{"type":"componentDynamic","position":[3,1]}],
_observedAttributes :["pipelineContent","navLinks"],
_observedAttributesType :["object","array"],

	data: function () {
		return {
			pipelineContent: Lyte.attr('object', { default: null }),
			navLinks: Lyte.attr('array', {
				default:[
					{label: 'Dashboard', route: 'main.dashboard'},
					{label: 'Contacts', route: 'main.dashboard'},
					{label: 'Pipeline', route: 'main.pipeline'},
					{label: 'Analytics', route: 'main.dashboard'}
				]
			})
		}
	},
	actions: {
		searchByName: function (event) {
			var pipelineContent = this.get('pipelineContent');
			if (!pipelineContent) {
				return;
			}

			var searchTerm = event.target.value.toLowerCase();
			var deals = pipelineContent.get('deals');
			var stages = [
				{ name: "Prospecting", label: "PROSPECTING", colClass: "pros-col", dotClass: "pros", deals: [], count: 0 },
				{ name: "Qualification", label: "QUALIFICATION", colClass: "qual-col", dotClass: "qual", deals: [], count: 0 },
				{ name: "Proposal", label: "PROPOSAL", colClass: "pro-col", dotClass: "pro", deals: [], count: 0 },
				{ name: "Closed", label: "CLOSED", colClass: "close-col", dotClass: "close", deals: [], count: 0 }
			];

			deals.forEach(function (deal) {
				deal.isWon = deal.substatus === 'won';
				deal.isLost = deal.substatus === 'lost';
				deal.showCompany = !deal.substatus;

				if (searchTerm && !deal.company.toLowerCase().includes(searchTerm) && !deal.project.toLowerCase().includes(searchTerm) && !deal.value.toLowerCase().includes(searchTerm)) {
					return;
				}

				for (var i = 0; i < stages.length; i++) {
					if (deal.status === stages[i].name.toLowerCase()) {
						stages[i].deals.push(deal);
						stages[i].count++;
						break;
					}
				}
			});

			pipelineContent.setData('stages', stages);
		}
	},
	methods: {
	}
});

var BASE_STAGES = [
	{ name: "Prospecting", label: "PROSPECTING", colClass: "pros-col", dotClass: "pros" },
	{ name: "Qualification", label: "QUALIFICATION", colClass: "qual-col", dotClass: "qual" },
	{ name: "Proposal", label: "PROPOSAL", colClass: "pro-col", dotClass: "pro" },
	{ name: "Closed", label: "CLOSED", colClass: "close-col", dotClass: "close" }
];

function distributeDeals(component) {
	var stages = BASE_STAGES.map(function (s) {
		return { name: s.name, label: s.label, colClass: s.colClass, dotClass: s.dotClass, deals: [], count: 0 };
	});
	var deals = component.get('deals');
	var searchTerm = (component.get('searchTerm') || '').toLowerCase();

	deals.forEach(function (deal) {
		deal.isWon = deal.substatus === 'won';
		deal.isLost = deal.substatus === 'lost';
		deal.showCompany = !deal.substatus;

		if (searchTerm && !deal.company.toLowerCase().includes(searchTerm) && !deal.project.toLowerCase().includes(searchTerm) && !deal.value.toLowerCase().includes(searchTerm)) {
			return;
		}

		for (var i = 0; i < stages.length; i++) {
			if (deal.status === stages[i].name.toLowerCase()) {
				stages[i].deals.push(deal);
				stages[i].count++;
				break;
			}
		}
	});

	component.setData('stages', stages);
}

Lyte.Component.register("pipeline-content", {
_template:"<template tag-name=\"pipeline-content\"> <div class=\"pipeline\"> <div class=\"sales\"> <h3>Sales Pipeline</h3> <div class=\"activity\"> <p>Managing 24 active deals valued at $1.2M</p> <div class=\"btns\"> <lyte-button class=\"sort-button\" id=\"sort-btn\" onclick=\"{{action('sortByValue')}}\" title=\"Sort by Value\"> <div class=\"icons\"> <i class=\"{{sortIcon}}\"></i> </div> <p>Sort By Value</p> </lyte-button> </div> </div> </div> <div class=\"deals1\"> <template is=\"for\" items=\"{{stages}}\" item=\"stage\" index=\"sIdx\"> <div class=\"{{stage.colClass}}\"> <div class=\"col-title\"> <div class=\"{{stage.dotClass}}\"><i class=\"fa-solid fa-circle\"></i> {{stage.label}}</div> <div class=\"num\">{{stage.count}}</div> </div> <div class=\"content\"> <template is=\"if\" value=\"{{stage.count}}\"> <template case=\"false\"> <p class=\"no-results\">No results found</p> </template> </template> <template is=\"for\" items=\"{{stage.deals}}\" item=\"item\" index=\"dIdx\"> <div class=\"{{item.cardClass}}\"> <template is=\"if\" value=\"{{item.highValue}}\"> <template case=\"true\"> <div class=\"high\">HIGH VALUE</div> </template> </template> <template is=\"if\" value=\"{{item.isWon}}\"> <template case=\"true\"> <div class=\"win-btn\"><i class=\"fa-regular fa-circle-check\"></i> WON</div> </template> </template> <template is=\"if\" value=\"{{item.isLost}}\"> <template case=\"true\"> <div class=\"lose-btn\"><i class=\"fa-regular fa-circle-xmark\"></i> LOST</div> </template> </template> <template is=\"if\" value=\"{{item.showCompany}}\"> <template case=\"true\"> <div class=\"core-btn\">{{item.company}}</div> </template> </template> <p class=\"cloud1\">{{item.project}}</p> <div class=\"value\"> <div class=\"value-label\"> <p>{{item.valueLabel}}</p> <p class=\"amount\">{{item.value}}</p> </div> <template is=\"if\" value=\"{{item.img}}\"> <template case=\"true\"> <img src=\"{{item.img}}\" alt=\"person-img\" class=\"per2\"> </template> </template> </div> </div> </template> </div> </div> </template> </div> </div> <div class=\"bottom-content\"> <div class=\"health\"> <div class=\"forecast\"> <p>WEIGHTED FORECAST</p> <span>$842,500</span> <div class=\"outer\"> <div class=\"inner\"></div> </div> </div> <div class=\"probablity\"> <p>WIN PROBABILITY</p> <span>64%</span> <p class=\"revenue\"><i class=\"fa-solid fa-arrow-trend-up\"></i> +5% from last month</p> </div> <div class=\"avg\"> <p>AVG. DEAL CYCLE</p> <span>42 DAYS</span> <p>Target: 35 Days</p> </div> <div class=\"optional\"> <div class=\"text\"> <p>PIPELINE HEALTH</p> <h2>Optimal</h2> </div> <div class=\"text-logo\"><i class=\"fa-solid fa-shield-heart\"></i></div> </div> </div> </div> </template>\n<style>pipeline-content {\n    display: block;\n    width: 100%;\n    height: 100%;\n    padding: 25px;\n    font-family: \"Inter\", sans-serif;\n    background-color: #f5f7fa;\n    overflow-y: auto;\n}\n\n.pipeline {\n    width: 100%;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n    gap: 20px;\n}\n\n.sales {\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    gap: 20px;\n}\n\n.sales h3 {\n    font-size: 34px;\n    width: 240px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.activity {\n    display: flex;\n    flex-direction: row;\n    justify-content: space-between;\n    gap: 20px;\n    font-size: 19px;\n    color: rgba(66, 71, 80, 1);\n}\n\n.activity p {\n    width: 400px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.btns {\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    align-items: center;\n}\n\n.btns div:hover {\n    background-color: rgba(0, 52, 102, 0.05);\n    border-radius: 8px;\n    cursor: pointer;\n}\n\n.sort-button {\n    width: 190px;\n    padding: 10px;\n    background-color: rgba(255, 255, 255, 1);\n    font-size: 17px;\n    text-align: center;\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    align-items: center;\n    justify-content: center;\n    border-radius: 8px;\n    border: none;\n    cursor: pointer;\n    font-family: \"Inter\", sans-serif;\n}\n\n.icons {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    margin-left: 5px;\n    cursor: pointer;\n    position: relative;\n    padding: 0;\n}\n\n.fa-solid.fa-sort-up,\n.fa-solid.fa-sort-down {\n    color: rgba(66, 71, 80, 1);\n    font-size: 17px;\n}\n\n.fa-solid.fa-sort-down {\n    position: absolute;\n    display: block;\n    top: -12px;\n}\n\n.fa-solid.fa-sort-up {\n    position: absolute;\n    display: block;\n    top: -6px;\n}\n\n.filter-btn p {\n    width: 50px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.sort-button p {\n    width: 120px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.deals1 {\n    width: 100%;\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 20px;\n    max-height: 630px;\n    overflow-y: auto;\n}\n\n.deals::-webkit-scrollbar {\n    width: 5px;\n}\n\n.deals::-webkit-scrollbar-thumb {\n    background: #cbd5e1;\n    border-radius: 4px;\n}\n\n.col {\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n}\n\n.col-title {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 14px 12px;\n}\n\n.pros-col,\n.qual-col,\n.pro-col,\n.nego-col,\n.close-col {\n    flex: 1;\n    flex-shrink: 0;\n    display: flex;\n    flex-direction: column;\n    gap: 25px;\n}\n\n.pros i {\n    color: rgba(115, 119, 129, 1);\n    font-size: 10px\n}\n\n.pro i {\n    color: rgba(183, 200, 225, 1);\n    font-size: 10px;\n}\n\n.qual i {\n    color: #184a81;\n    font-size: 10px;\n}\n\n.nego i {\n    color: rgba(0, 52, 102, 1);\n    font-size: 10px;\n}\n\n.close i {\n    color: rgba(104, 219, 169, 1);\n    font-size: 10px;\n}\n\n.pros,\n.qual,\n.pro,\n.nego,\n.close {\n    display: flex;\n    flex-direction: row;\n    gap: 10px;\n    font-size: 15px;\n    align-items: center;\n    color: rgba(115, 119, 129, 1);\n    font-weight: 400;\n}\n\n.num {\n    background: #eef2f6;\n    color: #374151;\n    font-size: 12px;\n    font-weight: 600;\n    width: 26px;\n    height: 26px;\n    border-radius: 50%;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n\n.content {\n    width: 100%;\n    height: 100%;\n    min-height: 400px;\n    border-radius: 15px;\n    background-color: #f1f4f9;\n    padding: 10px;\n    display: flex;\n    flex-direction: column;\n    gap: 20px;\n}\n\n.no-results {\n    color: #6b7280;\n    font-size: 14px;\n    text-align: center;\n    padding: 20px;\n}\n\n.tech,\n.lab {\n    width: 100%;\n    background-color: #ffffff;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    padding: 20px;\n    border-radius: 8px;\n    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);\n}\n\n.qual-tech {\n    width: 100%;\n    background-color: #ffffff;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    padding: 20px;\n    border-radius: 8px;\n    border-left: 6px solid rgba(26, 75, 132, 1);\n}\n\n.nego-tech {\n    width: 100%;\n    background-color: #ffffff;\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n    padding: 20px;\n    border-radius: 8px;\n    border-top: 3px solid rgba(26, 75, 132, 1);\n}\n\n.core-btn {\n    background-color: rgba(234, 238, 242);\n    padding: 10px;\n    width: 100px;\n    font-size: 12px;\n    color: rgba(66, 71, 80, 1);\n    font-weight: 600;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.win-btn {\n    padding: 10px;\n    width: fit-content;\n    font-size: 12px;\n    color: rgb(87, 217, 159);\n    font-weight: 600;\n}\n\n.win-btn i {\n    color: rgb(87, 217, 159) !important;\n    margin-right: 5px;\n}\n\n.lose-btn {\n    padding: 10px;\n    width: fit-content;\n    font-size: 12px;\n    color: rgb(229, 62, 62);\n    font-weight: 600;\n}\n\n.lose-btn i {\n    color: rgb(229, 62, 62) !important;\n    margin-right: 5px;\n}\n\n.close-col .content .tech,\n.close-col .content .lab {\n    border-style: dashed;\n    border-width: 1.5px;\n    border-color: rgba(195, 198, 209, 1);\n}\n\n.cloud1 {\n    width: 270px;\n    color: rgba(23, 28, 31, 1);\n    font-size: 18px;\n    font-weight: 400;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n    display: contents;\n}\n\n.value {\n    display: flex;\n    flex-direction: row;\n    gap: 20px;\n    padding: 10px;\n    font-size: 18px;\n    color: rgba(66, 71, 80, 1);\n    line-height: 30px;\n    align-items: end;\n    justify-content: space-between;\n}\n\n.value p {\n    width: 140px;\n    overflow: hidden;\n    text-overflow: ellipsis;\n    white-space: nowrap;\n}\n\n.amount {\n    font-size: 25px;\n    color: #04386B;\n    font-weight: 700;\n    font-family: \"Manrope\", sans-serif;\n}\n\n.per2 {\n    width: 40px;\n    height: 40px;\n    border-radius: 40%;\n}\n\n.high {\n    position: absolute;\n    right: 10px;\n    font-size: 11px;\n    font-weight: 600;\n    background-color: rgba(133, 248, 196, 1);\n    padding: 2px 6px;\n    border-radius: 4px;\n}\n\n.pro-col .content .lab {\n    position: relative;\n}\n\n.bottom-content {\n    width:100%;\n    padding: 23px;\n}\n\n.health {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 20px;\n    font-family: \"Manrope\", sans-serif;\n}\n\n.health>div {\n    background: #ffffff;\n    border-radius: 12px;\n    padding: 24px 28px;\n    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n}\n\n.forecast p {\n    font-size: 11px;\n    font-weight: 600;\n    letter-spacing: 1px;\n    color: #6b7280;\n    margin: 0;\n}\n\n.forecast span {\n    font-size: 30px;\n    font-weight: 700;\n    color: #04386B;\n    font-family: \"Manrope\", \"Inter\", sans-serif;\n}\n\n.outer {\n    width: 100%;\n    height: 4px;\n    background: #e2e8f0;\n    border-radius: 4px;\n    overflow: hidden;\n    margin-top: 8px;\n}\n\n.inner {\n    width: 65%;\n    height: 100%;\n    background: #1d4ed8;\n    border-radius: 4px;\n}\n\n.probablity p {\n    font-size: 11px;\n    font-weight: 600;\n    letter-spacing: 1px;\n    color: #6b7280;\n    margin: 0;\n}\n\n.probablity span {\n    font-size: 30px;\n    font-weight: 700;\n    color: #0a1628;\n}\n\n.probablity .revenue {\n    font-size: 13px;\n    color: #10b981;\n    font-weight: 500;\n    margin: 0;\n    letter-spacing: 0;\n}\n\n.probablity .revenue i {\n    margin-right: 4px;\n    color: #10b981;\n}\n\n.avg p {\n    font-size: 11px;\n    font-weight: 600;\n    letter-spacing: 1px;\n    color: #6b7280;\n    margin: 0;\n}\n\n.avg span {\n    font-size: 30px;\n    font-weight: 700;\n    color: #0a1628;\n}\n\n.avg p:last-child {\n    font-size: 13px;\n    color: #6b7280;\n    font-weight: 400;\n    letter-spacing: 0;\n}\n\n.optional {\n    background: #0f2744 !important;\n    color: #ffffff;\n    flex-direction: row !important;\n    align-items: center;\n    justify-content: space-between;\n}\n\n.optional .text {\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n}\n\n.optional .text p {\n    font-size: 11px;\n    font-weight: 600;\n    letter-spacing: 1px;\n    color: rgba(255, 255, 255, 0.7);\n    margin: 0;\n}\n\n.optional .text h2 {\n    font-size: 26px;\n    font-weight: 700;\n    color: #ffffff;\n    margin: 0;\n}\n\n.optional .text-logo {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.optional .text-logo i {\n    font-size: 30px;\n    color: rgba(255, 255, 255, 0.6);\n}\n\n@media (max-width: 1024px) {\n    pipeline-content {\n        padding: 15px;\n    }\n\n    .sales h3 {\n        font-size: 26px;\n    }\n\n    .activity {\n        flex-direction: column;\n        gap: 10px;\n        font-size: 16px;\n    }\n\n    .activity p {\n        width: 100%;\n    }\n\n    .sort-button {\n        width: 160px;\n        font-size: 15px;\n    }\n\n    .deals1 {\n        grid-template-columns: repeat(2, 1fr);\n        max-height: none;\n    }\n\n    .health {\n        grid-template-columns: repeat(2, 1fr);\n    }\n\n    .cloud1 {\n        width: 100%;\n    }\n\n    .value p {\n        width: 100px;\n    }\n\n    .amount {\n        font-size: 20px;\n    }\n}\n\n@media (max-width: 768px) {\n    pipeline-content {\n        padding: 10px;\n    }\n\n    .sales h3 {\n        font-size: 22px;\n        width: auto;\n    }\n\n    .activity {\n        font-size: 14px;\n    }\n\n    .sort-button {\n        width: 140px;\n        font-size: 14px;\n        padding: 8px;\n    }\n\n    .deals1 {\n        grid-template-columns: 1fr;\n    }\n\n    .health {\n        grid-template-columns: 1fr;\n    }\n\n    .health > div {\n        padding: 16px 20px;\n    }\n\n    .forecast span,\n    .probablity span,\n    .avg span {\n        font-size: 24px;\n    }\n\n    .optional .text h2 {\n        font-size: 20px;\n    }\n\n    .bottom-content {\n        padding: 10px;\n    }\n}\n\n</style>",
_dynamicNodes : [{"type":"attr","position":[1,1,3,3,1]},{"type":"attr","position":[1,1,3,3,1,1,1]},{"type":"componentDynamic","position":[1,1,3,3,1]},{"type":"attr","position":[1,3,1]},{"type":"for","position":[1,3,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1,1]},{"type":"text","position":[1,1,1,2]},{"type":"text","position":[1,1,3,0]},{"type":"attr","position":[1,3,1]},{"type":"if","position":[1,3,1],"cases":{"false":{"dynamicNodes":[]}},"default":{},"_dChild":{"false":{}}},{"type":"attr","position":[1,3,3]},{"type":"for","position":[1,3,3],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"attr","position":[1,1]},{"type":"if","position":[1,1],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,3]},{"type":"if","position":[1,3],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,5]},{"type":"if","position":[1,5],"cases":{"true":{"dynamicNodes":[]}},"default":{},"_dChild":{"true":{}}},{"type":"attr","position":[1,7]},{"type":"if","position":[1,7],"cases":{"true":{"dynamicNodes":[{"type":"text","position":[1,0],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}},{"type":"text","position":[1,9,0]},{"type":"text","position":[1,11,1,1,0]},{"type":"text","position":[1,11,1,3,0]},{"type":"attr","position":[1,11,3]},{"type":"if","position":[1,11,3],"cases":{"true":{"dynamicNodes":[{"type":"attr","position":[1],"caseName":"true"}]}},"default":{},"_dChild":{"true":{}}}]}]}],
_observedAttributes :["sortIcon","stages","deals","sortAsc"],
_observedAttributesType :["string","array","array","boolean"],

	data: function () {
		return {
			sortIcon: Lyte.attr('string',{default: 'fa-solid fa-sort-up'}),
			stages: Lyte.attr('array', {
				default: [
					{
						name: "Prospecting",
						label: "PROSPECTING",
						count: 4,
						colClass: "pros-col",
						dotClass: "pros"
					},
					{
						name: "Qualification",
						label: "QUALIFICATION",
						count: 3,
						colClass: "qual-col",
						dotClass: "qual"
					},
					{
						name: "Proposal",
						label: "PROPOSAL",
						count: 5,
						colClass: "pro-col",
						dotClass: "pro"
					},
					{
						name: "Closed",
						label: "CLOSED",
						count: 10,
						colClass: "close-col",
						dotClass: "close"
					}
				]
			}),
			deals: Lyte.attr('array', {
				default: [
					{
						company: "TECH CORE",
						project: "Enterprise Cloud Migration",
						valueLabel: "Value",
						value: "$45,000",
						img: "/components/images/per2.jpg",
						status: "prospecting",
						cardClass: "tech",
					},
					{
						company: "GROWTH LAB",
						project: "Data Analytics Suite",
						valueLabel: "Value",
						value: "$12,800",
						img: "/components/images/per3.jpg",
						status: "prospecting",
						cardClass: "lab",
					},
					{
						company: "NEXUS CORP",
						project: "Infrastructure Overhaul v2",
						valueLabel: "Value",
						value: "$185,000",
						img: "/components/images/per4.jpg",
						status: "qualification",
						cardClass: "qual-tech",
					},
					{
						company: "BLUE SKY INC",
						project: "Mobile App Dev Phase 1",
						valueLabel: "Value",
						value: "$62,000",
						img: "/components/images/per5.jpg",
						status: "proposal",
						cardClass: "tech",
					},
					{
						company: "GLOBAL LOGISTICS",
						project: "Supply Chain AI Integration",
						valueLabel: "Value",
						value: "$310,000",
						img: "/components/images/per6.jpg",
						status: "proposal",
						cardClass: "lab",
						highValue: true,
					},
					{
						company: "WON",
						project: "Annual License Renewal",
						valueLabel: "Final Value",
						value: "$15,000",
						img: "/components/images/per8.jpg",
						status: "closed",
						cardClass: "tech",
						substatus: "won"
					},
					{
						company: "LOST",
						project: "Startup Mentorship Pkg",
						valueLabel: "Missed Opportunity",
						value: "$5,000",
						img: "",
						status: "closed",
						cardClass: "lab",
						substatus: "lost",
					},
					{
						company: "ALPHATECH",
						project: "Website Redesign",
						valueLabel: "Value",
						value: "$18,000",
						img: "/components/images/per1.jpg",
						status: "prospecting",
						cardClass: "tech",
					},
					{
						company: "NEXTGEN SOLUTIONS",
						project: "CRM Integration",
						valueLabel: "Value",
						value: "$27,500",
						img: "/components/images/per2.jpg",
						status: "prospecting",
						cardClass: "lab",
					},
					{
						company: "DATABRIDGE",
						project: "Big Data Pipeline Setup",
						valueLabel: "Value",
						value: "$95,000",
						img: "/components/images/per3.jpg",
						status: "qualification",
						cardClass: "qual-tech",
					},
					{
						company: "CYBERCORE",
						project: "Security Audit System",
						valueLabel: "Value",
						value: "$42,000",
						img: "/components/images/per4.jpg",
						status: "qualification",
						cardClass: "qual-tech",
					},
					{
						company: "BLUESKY INC",
						project: "E-commerce Mobile App",
						valueLabel: "Value",
						value: "$68,000",
						img: "/components/images/per5.jpg",
						status: "proposal",
						cardClass: "tech",
					},
					{
						company: "GLOBAL LOGISTICS",
						project: "AI Warehouse Automation",
						valueLabel: "Value",
						value: "$320,000",
						img: "/components/images/per6.jpg",
						status: "proposal",
						cardClass: "lab",
						highValue: true,
					},
					{
						company: "WON",
						project: "Cloud Migration Package",
						valueLabel: "Final Value",
						value: "$120,000",
						img: "/components/images/per2.jpg",
						status: "closed",
						cardClass: "tech",
						substatus: "won"
					},
					{
						company: "LOST",
						project: "Startup SaaS Platform",
						valueLabel: "Missed Opportunity",
						value: "$9,000",
						img: "",
						status: "closed",
						cardClass: "lab",
						substatus: "lost"
					}
				]
			}),
			sortAsc: Lyte.attr('boolean', { default: false })
		}
	},
	init: function () {
		distributeDeals(this);
	},
	actions: {
		sortByValue: function () {
			var stages = this.get('stages').slice();
			var sortAsc = this.get('sortAsc');
			stages.forEach(function (stage) {
				if (stage.deals) {
					stage.deals = stage.deals.slice().sort(function (a, b) {
						var valA = parseFloat(a.value.replace(/[$,]/g, '')) || 0;
						var valB = parseFloat(b.value.replace(/[$,]/g, '')) || 0;
						return sortAsc ? valA - valB : valB - valA;
					});
				}
			});
			this.setData('stages', stages);
			this.setData('sortAsc', !sortAsc);
			this.setData('sortIcon', !sortAsc ? 'fa-solid fa-sort-down' : 'fa-solid fa-sort-up');
		},
	},
	methods: {
	}
});

Lyte.Component.register("pipeline-page", {
_template:"<template tag-name=\"pipeline-page\"> <nav-bar></nav-bar> <pipeline-content></pipeline-content> </template>\n<style>@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');\n\n* {\n    padding: 0;\n    margin: 0;\n    box-sizing: border-box;\n}\n\npipeline-page {\n    background-color: #f6fafe;\n    font-family: \"Manrope\", sans-serif;\n}\n\n.pipeline-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 20px;\n    border-bottom: 1px solid #e0e0e0;\n}\n\npipeline-page nav-bar .search {\n    display: block;\n}</style>",
_dynamicNodes : [{"type":"componentDynamic","position":[1]},{"type":"componentDynamic","position":[3]}],
_observedAttributes :["navBar","pipelineContent"],
_observedAttributesType :["object","object"],

	data: function () {
		return {
			navBar: Lyte.attr('object', { default: null }),
			pipelineContent: Lyte.attr('object', { default: null })
		}
	},
	didRender: function () {
		if (!this.get('navBar')) {
			var navBarNode = this.$node.querySelector('nav-bar');
			var pcNode = this.$node.querySelector('pipeline-content');
			if (navBarNode && navBarNode.component && pcNode && pcNode.component) {
				this.setData('navBar', navBarNode.component);
				this.setData('pipelineContent', pcNode.component);
				navBarNode.component.setData('pipelineContent', pcNode.component);
			}
		}
	},
	actions: {
	},
	methods: {
	}
});

Lyte.Component.register("popup-overlay", {
_template:"<template tag-name=\"popup-overlay\"> <lyte-popover lt-prop-origin-elem=\"#new-note-btn\" lt-prop-show=\"{{lbind(showPopup)}}\" lt-prop-type=\"box\" lt-prop-wrapper-class=\"note-popover-center\"> <template is=\"registerYield\" yield-name=\"popover\"> <lyte-popover-header>Add New Note</lyte-popover-header> <lyte-popover-content> <div class=\"popup-body\"> <label>Title</label> <lyte-input id=\"note-title\" lt-prop-appearance=\"box\" lt-prop-placeholder=\"Enter note title\" lt-prop-value=\"{{lbind(title)}}\"> </lyte-input> <label>Type</label> <lyte-dropdown id=\"note-type\" lt-prop-selected=\"{{lbind(selectedType)}}\" lt-prop-user-value=\"label\" lt-prop-system-value=\"value\" lt-prop-placeholder=\"Select Type\" onchange=\"{{action('typeChanged',event)}}\"> <template is=\"registerYield\" yield-name=\"yield\"> <lyte-drop-box> <lyte-drop-body> <template is=\"for\" items=\"{{noteTypes}}\" item=\"item\"> <lyte-drop-item data-value=\"{{item.value}}\"> {{item.label}} </lyte-drop-item> </template> </lyte-drop-body> </lyte-drop-box> </template> </lyte-dropdown> <label>Description</label> <lyte-input id=\"note-description\" lt-prop-appearance=\"box\" lt-prop-placeholder=\"Enter note details\" lt-prop-value=\"{{lbind(description)}}\"> </lyte-input> <label>Tags</label> <lyte-input id=\"note-tags\" lt-prop-appearance=\"box\" lt-prop-placeholder=\"e.g. Email Outbound\" lt-prop-value=\"{{lbind(tags)}}\"> </lyte-input> </div> </lyte-popover-content> <lyte-popover-footer> <lyte-button onclick=\"{{action('closeNotePopup')}}\"> <template is=\"registerYield\" yield-name=\"text\">Cancel</template> </lyte-button> <lyte-button lt-prop-appearance=\"primary\" onclick=\"{{action('addNote')}}\"> <template is=\"registerYield\" yield-name=\"text\">Add Note</template> </lyte-button> </lyte-popover-footer> </template> </lyte-popover> </template>\n<style>@import url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap');\n\npopup-overlay {\n    display: block;\n    position: static;\n    height: auto;\n    background: none;\n}\n\n.popup-overlay-mask {\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.5);\n    z-index: 9999;\n    display: none;\n    justify-content: center;\n    align-items: center;\n}\n\n.popup-box {\n    background: #ffffff;\n    width: 480px;\n    max-height: 90vh;\n    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);\n    overflow-y: auto;\n    animation: popupIn 0.3s ease;\n    position: relative;\n}\n\n@keyframes popupIn {\n    from {\n        opacity: 0;\n        transform: scale(0.9) translateY(20px);\n    }\n\n    to {\n        opacity: 1;\n        transform: scale(1) translateY(0);\n    }\n}\n\n.popup-header {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 20px 25px;\n    border-bottom: 1px solid #eaeef2;\n    font-family: \"Inter\", sans-serif;\n}\n\n.popup-header h3 {\n    font-size: 20px;\n    color: rgba(0, 52, 102, 1);\n    margin: 0;\n}\n\n.popup-close {\n    font-size: 28px;\n    color: rgba(66, 71, 80, 1);\n    cursor: pointer;\n    transition: color 0.2s;\n}\n\n.popup-close:hover {\n    color: rgb(229, 62, 62);\n}\n\n.popup-body label {\n    font-size: 14px;\n    font-weight: 600;\n    color: rgba(66, 71, 80, 1);\n}\n\n.popup-body lyte-dropdown {\n    position: relative;\n    z-index: 10000;\n}\n\n.popup-body .lyteInputBox input {\n    background: #F9FAFB;\n    border-radius: 10px;\n    font-family: \"Inter\", sans-serif;\n}\n\n.note-type-select {\n    cursor: pointer;\n    appearance: auto;\n}\n\n.popup-body input,\n.popup-body select,\n.popup-body textarea {\n    border-radius: 10px;\n    background-color: #F9FAFB;\n}\n\n.popup-body input:focus,\n.popup-body select:focus,\n.popup-body textarea:focus {\n    border-color: rgba(0, 52, 102, 1);\n    background: #ffffff;\n}\n\n.popup-body textarea:hover {\n    border-color: #a0aab4;\n}\n\n.popup-body .lyteInputBox input:focus {\n    border: none;\n    background: transparent;\n}\n\n.popup-body textarea {\n    resize: vertical;\n}\n\n.popup-submit {\n    margin-top: 8px;\n    padding: 12px;\n    background: linear-gradient(#04386B, #184a81);\n    color: white;\n    border: none;\n    font-size: 16px;\n    font-weight: 600;\n    cursor: pointer;\n    text-align: center;\n    transition: all 0.3s ease;\n    font-family: \"Inter\", sans-serif;\n}\n\n.popup-submit:hover {\n    background: linear-gradient(#184a81, #04386B);\n    transform: translateY(-1px);\n    box-shadow: 0 4px 12px rgba(0, 52, 102, 0.3);\n}\n\npopup-overlay .lyteInputBox .lyteField {\n    border: 1px solid #dfe3e7 !important;\n    font-family: \"Inter\", sans-serif;\n    background: #f9fafb;\n    transition: border-color 0.2s, background-color 0.2s;\n}\n\n.lyteInputBox .lyteField {\n    border: none;\n    border-radius: 10px;\n}\n\n.lyteInputBox.lyteInputFocus .lyteField {\n    border: 1px solid #a0aab4 !important;\n}\n\n.lyteInputBox.lyteInputFocus .lyteField {\n    background: #ffffff;\n}\n\npopup-overlay .lyteInputBox input:hover,\npopup-overlay .lyteInputBox input:focus {\n    border: none;\n    outline: none;\n}\n\npopup-overlay lyte-dropdown {\n    width: 100%;\n    display: block;\n    min-height: 36px;\n    border: 1px solid #dfe3e7;\n    padding: 6px 10px;\n    background: #f9fafb;\n    cursor: pointer;\n    transition: border-color 0.2s, background-color 0.2s;\n}\n\npopup-overlay lyte-dropdown:hover {\n    border-color: #0b60b6;\n}\n\npopup-overlay lyte-dropdown.lyteDropdownOpen,\npopup-overlay lyte-dropdown.lyteDropdownOpened,\npopup-overlay lyte-dropdown.lyte-drop-open {\n    border: 1px solid rgba(0, 52, 102, 1);\n    background: #ffffff;\n}\n\nlyte-drop-button {\n    width: 100%;\n    border: 1px solid #dfe3e7;\n    font-size: 15px;\n    font-family: \"Inter\", sans-serif;\n    color: #171c1f;\n    background: transparent;\n    outline: none;\n    display: flex;\n    flex-direction: row;\n    justify-content: space-between;\n    align-items: center;\n    padding: 10px 14px;\n    cursor: pointer;\n    border-radius: 10px;\n}\n\npopup-overlay lyte-drop-button:hover,\npopup-overlay lyte-drop-button:focus {\n    border: none;\n    border-radius: 10px;\n}\n\npopup-overlay lyte-drop-button.lyteDropButtonDown {\n    border: none;\n    box-shadow: none;\n}\n\npopup-overlay lyte-dropdown .lyteDummyEventContainer:focus lyte-drop-button,\npopup-overlay lyte-dropdown .lyteDummyEventContainer:focus lyte-drop-button:hover {\n    border: none;\n    box-shadow: none;\n}\n\npopup-overlay lyte-drop-box {\n    width: 100%;\n    border: 1px solid #dfe3e7;\n    background: #ffffff;\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n    margin-top: 4px;\n    overflow: hidden;\n}\n\npopup-overlay lyte-drop-item {\n    padding: 10px 14px;\n    font-size: 15px;\n    font-family: \"Inter\", sans-serif;\n    color: #171c1f;\n    cursor: pointer;\n    transition: background 0.15s;\n}\n\npopup-overlay lyte-drop-item:hover,\npopup-overlay lyte-drop-item.lyteDropdownActive {\n    background: #f0f4f8;\n    border-radius: 10px;\n}\n\npopup-overlay lyte-drop-item.lyteDropdownSelected {\n    background: #e8eef4;\n    color: rgba(0, 52, 102, 1);\n    font-weight: 600;\n    border-radius: 10px;\n\n}\n\npopup-overlay .drop-box {\n    width: 100%;\n}\n\n.note-popover-center {\n    display: flex;\n    align-items: center;\n    justify-content: center;\n}\n\n.note-popover-center .lytePopover {\n    position: fixed !important;\n    top: 50% !important;\n    left: 50% !important;\n    transform: translate(-50%, -50%) !important;\n    background: #ffffff;\n    width: 470px !important;\n    max-height: 90vh;\n    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);\n    overflow-y: auto;\n    border-radius: 15px;\n    padding: 10px;\n    font-family: \"Inter\", sans-serif;\n}\n\n.note-popover-center .lytePopoverArrowIcon {\n    display: none !important;\n}\n\n.yield {\n    width: 100%;\n    border: 1px solid #dfe3e7;\n    background: #ffffff;\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);\n    margin-top: 4px;\n    overflow: hidden;\n    display: block;\n    padding: 10px;\n}\n\n#document-fragment lyte-drop-box {\n    width: 100%;\n}\n\nlyte-popover-header {\n    font-size: 20px;\n    color: rgba(0, 52, 102, 1);\n    margin: 0;\n    font-weight: 800;\n    font-family: \"Inter\", sans-serif;\n}\n</style>",
_dynamicNodes : [{"type":"attr","position":[1]},{"type":"registerYield","position":[1,1],"dynamicNodes":[{"type":"componentDynamic","position":[1]},{"type":"attr","position":[3,1,3]},{"type":"componentDynamic","position":[3,1,3]},{"type":"attr","position":[3,1,7]},{"type":"registerYield","position":[3,1,7,1],"dynamicNodes":[{"type":"attr","position":[1,1,1]},{"type":"for","position":[1,1,1],"dynamicNodes":[{"type":"attr","position":[1]},{"type":"text","position":[1,1]},{"type":"componentDynamic","position":[1]}]},{"type":"componentDynamic","position":[1,1]},{"type":"componentDynamic","position":[1]}]},{"type":"componentDynamic","position":[3,1,7]},{"type":"attr","position":[3,1,11]},{"type":"componentDynamic","position":[3,1,11]},{"type":"attr","position":[3,1,15]},{"type":"componentDynamic","position":[3,1,15]},{"type":"componentDynamic","position":[3]},{"type":"attr","position":[5,1]},{"type":"registerYield","position":[5,1,1],"dynamicNodes":[]},{"type":"componentDynamic","position":[5,1]},{"type":"attr","position":[5,3]},{"type":"registerYield","position":[5,3,1],"dynamicNodes":[]},{"type":"componentDynamic","position":[5,3]},{"type":"componentDynamic","position":[5]}]},{"type":"componentDynamic","position":[1]}],
_observedAttributes :["showPopup","title","description","tags","selectedType","noteTypes"],
_observedAttributesType :["boolean","string","string","string","string","array"],

	data: function () {
		return {
			showPopup: Lyte.attr("boolean", { default: false }),

			title: Lyte.attr("string"),
			description: Lyte.attr("string"),
			tags: Lyte.attr("string"),

			selectedType: Lyte.attr("string", { default: "note" }),

			noteTypes: Lyte.attr("array", {
				default: [
					{ label: "Private Note", value: "note" },
					{ label: "Email", value: "email" },
					{ label: "Call", value: "call" }
				]
			})
		}
	},
	actions: {
		addNote: function () {
			var title = this.get('title');
			var description = this.get('description');
			var tagsRaw = this.get('tags');
			var type = this.get('selectedType');

			var titleEl = document.getElementById('note-title');
			var descEl = document.getElementById('note-description');
			var tagsEl = document.getElementById('note-tags');

			if (titleEl) {
				title = titleEl.get('ltPropValue');
			}
			if (descEl) {
				description = descEl.get('ltPropValue');
			}
			if (tagsEl) {
				tagsRaw = tagsEl.get('ltPropValue');
			}

			if (!title || !description) {
				alert('Please fill in title and description.');
				return;
			}

			var now = new Date();
			var dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' +
				now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
			var isoDate = now.toISOString();

			var iconMap = { note: 'fa-regular fa-file-lines', email: 'fa-regular fa-envelope', call: 'fa-solid fa-phone' };
			var iconClassMap = { note: 'note-icon', email: 'email-icon', call: 'call-icon' };

			var parsedTags = [];
			if (tagsRaw) {
				parsedTags = tagsRaw.split(',').map(function (t) { return t.trim(); }).filter(function (t) { return t; });
			}

			var newEntry = {
				icon: iconMap[type],
				iconClass: iconClassMap[type],
				title: title,
				date: dateStr,
				dataDate: isoDate,
				desc: description,
				tags: parsedTags,
				quote: false,
				people: null
			};

			var dataCompEl = document.querySelector('data-comp');
			if (dataCompEl && dataCompEl.component) {
				var entries = dataCompEl.component.get('entries').slice();
				var isAscendingOrder = dataCompEl.component.get('sortAsc');
				if (isAscendingOrder) {
					Lyte.arrayUtils(entries, 'push', newEntry);
				} else {
					Lyte.arrayUtils(entries, 'insertAt', 0, newEntry);
				}
				dataCompEl.component.setData('entries', entries);
			}
			this.setData('showPopup', false);

			if (titleEl && titleEl.component) {
				titleEl.component.setData('ltPropValue', '');
			}
			if (descEl && descEl.component) {
				descEl.component.setData('ltPropValue', '');
			}
			if (tagsEl && tagsEl.component) {
				tagsEl.component.setData('ltPropValue', '');
			}
			this.setData('title', '');
			this.setData('description', '');
			this.setData('tags', '');
			this.setData('selectedType', 'note');
			
		},
		closeNotePopup: function () {
			this.setData('showPopup', false);
		},
		typeChanged: function (event) {
			var selectedValue = event.target.getAttribute('lt-prop-selected') || event.target.value;
			this.setData('selectedType', selectedValue);
		}
	},
	didRender: function () {
		this.setData('selectedType', 'note');
	},
	methods: {}
});
Lyte.Router.configureDefaults({baseURL:'',history : "html5"});

Lyte.Router.configureRoutes(function(){
	this.route('index',{path:'/'});
	this.route('main',{path:'/dashboard-page'}, function() {
		this.route('dashboard',{path:'dashboard'});
		this.route('pipeline',{path:'pipeline'});
	});

});

Lyte.Router.beforeRouteTransition = function() {
	//console.log('before Route Change');
}

Lyte.Router.afterRouteTransition = function() {
	//console.log('after Route Change');
}
