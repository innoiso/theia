// *****************************************************************************
// Copyright (C) 2025 EclipseSource and others.
//
// This program and the accompanying materials are made available under the
// terms of the Eclipse Public License v. 2.0 which is available at
// http://www.eclipse.org/legal/epl-2.0.
//
// This Source Code may also be made available under the following Secondary
// Licenses when the conditions for such availability set forth in the Eclipse
// Public License v. 2.0 are satisfied: GNU General Public License, version 2
// with the GNU Classpath Exception which is available at
// https://www.gnu.org/software/classpath/license.html.
//
// SPDX-License-Identifier: EPL-2.0 OR GPL-2.0-only WITH Classpath-exception-2.0
// *****************************************************************************

import { injectable } from '@theia/core/shared/inversify';
import { Command, CommandContribution, CommandRegistry, MenuContribution, MenuModelRegistry } from '@theia/core';
import { CommonMenus, AbstractViewContribution } from '@theia/core/lib/browser';
import { SpatialShellWidget } from './spatial-shell-widget';

export namespace SpatialUICommands {
    export const TOGGLE_SPATIAL_UI: Command = {
        id: 'spatial-ui:toggle',
        label: 'Toggle Spatial UI'
    };
}

@injectable()
export class SpatialUIContribution extends AbstractViewContribution<SpatialShellWidget> implements CommandContribution, MenuContribution {

    constructor() {
        super({
            widgetId: SpatialShellWidget.ID,
            widgetName: SpatialShellWidget.LABEL,
            defaultWidgetOptions: {
                area: 'main'
            },
            toggleCommandId: SpatialUICommands.TOGGLE_SPATIAL_UI.id
        });
    }

    registerCommands(commands: CommandRegistry): void {
        commands.registerCommand(SpatialUICommands.TOGGLE_SPATIAL_UI, {
            execute: () => this.openView({ activate: true, reveal: true })
        });
    }

    registerMenus(menus: MenuModelRegistry): void {
        menus.registerMenuAction(CommonMenus.VIEW_VIEWS, {
            commandId: SpatialUICommands.TOGGLE_SPATIAL_UI.id,
            label: 'Spatial UI',
            order: '1000'
        });
    }
}
