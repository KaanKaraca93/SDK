System.register([], (function (exports) {
    'use strict';
    return {
        execute: (function () {

            class HelloWorld {
                constructor(widgetContext) {
                    this.widgetContext = widgetContext;
                    this.addContent();
                    this.updateMessage();
                }
                settingsSaved() {
                    this.updateMessage();
                }
                addContent() {
                    const div = $("<div/>");
                    const h1 = $("<h1/>").css({ "margin-top": "20px", "text-align": "center" });
                    div.append(h1);
                    this.widgetContext.getElement().append(div);
                    this.messageElement = h1;
                }
                updateMessage() {
                    const message = this.widgetContext.getSettings().get("Message");
                    this.messageElement.text(message);
                }
            }
            const widgetFactory = exports("widgetFactory", (context) => {
                return new HelloWorld(context);
            });

        })
    };
}));
