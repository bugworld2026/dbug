"use strict";
/********************************************************************************
 * Copyright (C) 2026 EclipseSource and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the MIT License, which is available in the project root.
 *
 * SPDX-License-Identifier: MIT
 ********************************************************************************/
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TheiaIDEAIRegistryConfiguration = void 0;
const ai_registry_configuration_1 = require("@theia/ai-registry/lib/common/ai-registry-configuration");
const inversify_1 = require("@theia/core/shared/inversify");
const theia_ide_config_1 = require("./theia-ide-config");
let TheiaIDEAIRegistryConfiguration = class TheiaIDEAIRegistryConfiguration extends ai_registry_configuration_1.AIRegistryConfiguration {
    getToolName() {
        return (0, theia_ide_config_1.getBrandingVariant)() === 'next' ? 'theia-ide-next' : 'theia-ide';
    }
};
exports.TheiaIDEAIRegistryConfiguration = TheiaIDEAIRegistryConfiguration;
exports.TheiaIDEAIRegistryConfiguration = TheiaIDEAIRegistryConfiguration = __decorate([
    (0, inversify_1.injectable)()
], TheiaIDEAIRegistryConfiguration);
//# sourceMappingURL=theia-ide-ai-registry-configuration.js.map