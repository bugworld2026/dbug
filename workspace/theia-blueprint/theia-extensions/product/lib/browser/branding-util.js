"use strict";
/********************************************************************************
 * Copyright (C) 2020 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderProductName = renderProductName;
exports.renderWhatIs = renderWhatIs;
exports.renderExtendingCustomizing = renderExtendingCustomizing;
exports.renderSupport = renderSupport;
exports.renderTickets = renderTickets;
exports.renderSourceCode = renderSourceCode;
exports.renderDocumentation = renderDocumentation;
exports.renderCollaboration = renderCollaboration;
exports.renderDownloads = renderDownloads;
const React = __importStar(require("react"));
const theia_ide_config_1 = require("./theia-ide-config");
function renderProductName() {
    const variant = (0, theia_ide_config_1.getBrandingVariant)();
    const suffix = variant !== 'stable' ? ` ${variant.charAt(0).toUpperCase() + variant.slice(1)}` : '';
    return React.createElement("h1", null,
        "Eclipse Theia ",
        React.createElement("span", { className: "gs-blue-header" }, "IDE"),
        suffix);
}
function BrowserLink(props) {
    return React.createElement("a", { role: 'button', tabIndex: 0, href: props.url, target: '_blank' }, props.text);
}
function renderWhatIs(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "What is this?"),
        React.createElement("div", null,
            "The Eclipse Theia IDE is a modern and open IDE for cloud and desktop. The Theia IDE is based on the ",
            React.createElement(BrowserLink, { text: "Theia platform", url: "https://theia-ide.org", windowService: windowService }),
            "."),
        React.createElement("div", null,
            "The IDE is available as a ",
            React.createElement(BrowserLink, { text: "downloadable desktop application", url: "https://theia-ide.org//#theiaidedownload", windowService: windowService }),
            ". You can also ",
            React.createElement(BrowserLink, { text: "try the latest version of the Theia IDE online", url: "https://try.theia-cloud.io/", windowService: windowService }),
            ". The online test version is limited to 30 minutes per session and hosted via ",
            React.createElement(BrowserLink, { text: "Theia Cloud", url: "https://theia-cloud.io/", windowService: windowService }),
            "."));
}
function renderExtendingCustomizing(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Extending/Customizing the Theia IDE"),
        React.createElement("div", null,
            "You can extend the Theia IDE at runtime by installing VS Code extensions, e.g. from the ",
            React.createElement(BrowserLink, { text: "OpenVSX registry", url: "https://open-vsx.org/", windowService: windowService }),
            ", an open marketplace for VS Code extensions. Just open the extension view or browse ",
            React.createElement(BrowserLink, { text: "OpenVSX online", url: "https://open-vsx.org/", windowService: windowService }),
            "."),
        React.createElement("div", null,
            "Furthermore, the Theia IDE is based on the flexible Theia platform. Therefore, the Theia IDE can serve as a ",
            React.createElement("span", { className: 'gs-text-bold' }, "template"),
            " for building custom tools and IDEs. Browse ",
            React.createElement(BrowserLink, { text: "the documentation", url: "https://theia-ide.org/docs/composing_applications/", windowService: windowService }),
            " to help you customize and build your own Eclipse Theia-based product."));
}
function renderSupport(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Professional Support"),
        React.createElement("div", null,
            "Professional support, implementation services, consulting and training for building tools like Theia IDE and for building other tools based on Eclipse Theia is available by selected companies as listed on the ",
            React.createElement(BrowserLink, { text: " Theia support page", url: "https://theia-ide.org/support/", windowService: windowService }),
            "."));
}
function renderTickets(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Reporting feature requests and bugs"),
        React.createElement("div", null,
            "The features in the Eclipse Theia IDE are based on Theia and the included extensions/plugins. For bugs in Theia please consider opening an issue in the ",
            React.createElement(BrowserLink, { text: "Theia project on Github", url: "https://github.com/eclipse-theia/theia/issues/new/choose", windowService: windowService }),
            "."),
        React.createElement("div", null,
            "Eclipse Theia IDE only packages existing functionality into a product and installers for the product. If you believe there is a mistake in packaging, something needs to be added to the packaging or the installers do not work properly, please ",
            React.createElement(BrowserLink, { text: "open an issue on Github", url: "https://github.com/eclipse-theia/theia-ide/issues/new/choose", windowService: windowService }),
            " to let us know."));
}
function renderSourceCode(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Source Code"),
        React.createElement("div", null,
            "The source code of Eclipse Theia IDE is available on ",
            React.createElement(BrowserLink, { text: "Github", url: "https://github.com/eclipse-theia/theia-ide", windowService: windowService }),
            "."));
}
function renderDocumentation(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Documentation"),
        React.createElement("div", null,
            "Please see the ",
            React.createElement(BrowserLink, { text: "documentation", url: "https://theia-ide.org/docs/user_getting_started/", windowService: windowService }),
            " on how to use the Theia IDE."));
}
function renderCollaboration(windowService) {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Collaboration"),
        React.createElement("div", null,
            "The IDE features a built-in collaboration feature. You can share your workspace with others and work together in real-time by clicking on the ",
            React.createElement("i", null, "Collaborate"),
            " item in the status bar. The collaboration feature is powered by the ",
            React.createElement(BrowserLink, { text: "Open Collaboration Tools", url: "https://www.open-collab.tools/", windowService: windowService }),
            " project and uses their public server infrastructure."));
}
function renderDownloads() {
    return React.createElement("div", { className: 'gs-section' },
        React.createElement("h3", { className: 'gs-section-header' }, "Updates and Downloads"),
        React.createElement("div", { className: 'gs-action-container' },
            "You can update Eclipse Theia IDE directly in this application by navigating to File ",
            '>',
            " Preferences ",
            '>',
            " Check for Updates\u2026 Moreover the application will check for updates after each launch automatically."),
        React.createElement("div", { className: 'gs-action-container' }, "Alternatively you can download the most recent version from the download page."));
}
//# sourceMappingURL=branding-util.js.map