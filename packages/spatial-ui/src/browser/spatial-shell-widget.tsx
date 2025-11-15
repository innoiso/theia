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

import { injectable, inject, postConstruct } from '@theia/core/shared/inversify';
import { ReactWidget } from '@theia/core/lib/browser/widgets/react-widget';
import * as React from '@theia/core/shared/react';
import { MessageService } from '@theia/core';
import { ScmService } from '@theia/scm/lib/browser/scm-service';
import { EditorManager } from '@theia/editor/lib/browser';
import { WorkspaceService } from '@theia/workspace/lib/browser';

import {
    VersionControlSidebar,
    FileChange,
    Commit
} from './components/version-control-sidebar';
import {
    AIAssistantSidebar,
    ChatMessage
} from './components/ai-assistant-sidebar';
import {
    EditorPanel,
    EditorTab
} from './components/editor-panel';
import {
    TerminalPanel
} from './components/terminal-panel';

@injectable()
export class SpatialShellWidget extends ReactWidget {
    static readonly ID = 'spatial-shell-widget';
    static readonly LABEL = 'Spatial UI';

    @inject(MessageService)
    protected readonly messageService: MessageService;

    @inject(ScmService)
    protected readonly scmService: ScmService;

    @inject(EditorManager)
    protected readonly editorManager: EditorManager;

    @inject(WorkspaceService)
    protected readonly workspaceService: WorkspaceService;

    protected stagedChanges: FileChange[] = [];
    protected unstagedChanges: FileChange[] = [];
    protected commits: Commit[] = [];
    protected chatMessages: ChatMessage[] = [];
    protected editorTabs: EditorTab[] = [];
    protected activeTabId = '';
    protected workingDirectory = '~/projects/theia';
    protected terminalExpanded = false;

    @postConstruct()
    protected init(): void {
        this.id = SpatialShellWidget.ID;
        this.title.label = SpatialShellWidget.LABEL;
        this.title.closable = true;
        this.title.iconClass = 'fa fa-window-maximize';

        this.addClass('theia-spatial-shell');
        this.initializeData();
        this.update();
    }

    protected initializeData(): void {
        // Initialize with sample data
        this.stagedChanges = [
            { path: 'index.js', status: 'M', staged: true },
            { path: 'package.json', status: 'M', staged: true }
        ];

        this.unstagedChanges = [
            { path: 'README.md', status: 'M', staged: false }
        ];

        this.commits = [
            {
                message: 'feat: Implement AI chat interface',
                author: 'Alex Green',
                timestamp: '2 hours ago',
                avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLw2Ui2GYO8gu_qekcYtLQnf3_Vyj3fAYw1EEZ5Mbyfpoz5ZLtDNpqrq172Ljk2Fs_NXqQ9400xOsIHYPtC0BW4ZwNcQzyNnE0O6XOb9BzGFKO-mLCG5T-VStKT2ADQUdPzkOinvhnjO3iBrykGs3geNXNFhFUMgFw7n2uQ-7UOwH8Doj_g-b_Za3QF3Cn_QtD13f8wR95dTkbMY_oHbgXaOl3SnY5DkzsvDTb6ZGRE6kHmS_Q0B5tPpy_yFreyNdtkHTewYJzVV85'
            },
            {
                message: 'fix: Resolve rendering bug in terminal',
                author: 'Alex Green',
                timestamp: '5 hours ago',
                avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLHdlKCwviwwN_pE9Fz-aJqKY90oqzBgqA2BvuFIK5k9T9YRjMw9vmo-9rje8-pmzFE3fJbuT5OQM46Taz7rSehjaupuEm3FOnnR6g6U8vByQxDoZ7bt3T79Q8bD_f1ill53Lzz8i7GAtWRVr4gbSbSclrXgsLA_D_bigHDLrMV7eZCqtqcVlHQW9XzNQ7grrwUqmMquKfE2sBXuSy2yqW2On48kab1uC9fS1Q5t_xlFKjIt68TZJog-8PXPPhAo1r_TBnMjHongJK'
            }
        ];

        this.chatMessages = [
            {
                sender: 'AI Assistant',
                text: 'Hello! How can I help you code today? Feel free to ask a question, use voice input, or select context from your open files.',
                avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoGII2REcDv5IqCe03vPr7inJjyx3acEC-N_BU1JybZqUAnmIxzMWrfCim--4whJQV4A3SqPzHe6jO_DnA2SErUTvRKemMH2dlbt3Lcia0vaaljfMf8UZK4I0jGcVyOKnqCN2ZEYmFnqy6fMc1PnWBDErYZjxmOae71TPKf_ogzvLhRYcZWro6b5aV1UPgMz4OdWilPjDeseQYdY7LoTcyaJxqCP1PBM7LhfdHgK3Y_ksBGbYvo-hN-YkiN-vwIaBpqvPU066PUH4m',
                isAI: true
            }
        ];

        this.editorTabs = [
            { id: 'readme', label: 'README.md', path: '/README.md' },
            { id: 'package', label: 'package.json', path: '/package.json' },
            { id: 'index', label: 'index.js', path: '/index.js', isDirty: true }
        ];

        this.activeTabId = 'index';

        // Get actual workspace directory if available
        const roots = this.workspaceService.tryGetRoots();
        if (roots.length > 0) {
            this.workingDirectory = roots[0].resource.path.toString();
        }
    }

    protected handleFileClick = (file: FileChange): void => {
        this.messageService.info(`Clicked on file: ${file.path}`);
    };

    protected handleCommitClick = (commit: Commit): void => {
        this.messageService.info(`Clicked on commit: ${commit.message}`);
    };

    protected handleSendMessage = (message: string): void => {
        this.chatMessages = [
            ...this.chatMessages,
            {
                sender: 'You',
                text: message,
                avatarUrl: 'https://via.placeholder.com/40',
                isAI: false
            }
        ];
        this.update();

        // Simulate AI response
        setTimeout(() => {
            this.chatMessages = [
                ...this.chatMessages,
                {
                    sender: 'AI Assistant',
                    text: `I received your message: "${message}". How can I help you with that?`,
                    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoGII2REcDv5IqCe03vPr7inJjyx3acEC-N_BU1JybZqUAnmIxzMWrfCim--4whJQV4A3SqPzHe6jO_DnA2SErUTvRKemMH2dlbt3Lcia0vaaljfMf8UZK4I0jGcVyOKnqCN2ZEYmFnqy6fMc1PnWBDErYZjxmOae71TPKf_ogzvLhRYcZWro6b5aV1UPgMz4OdWilPjDeseQYdY7LoTcyaJxqCP1PBM7LhfdHgK3Y_ksBGbYvo-hN-YkiN-vwIaBpqvPU066PUH4m',
                    isAI: true
                }
            ];
            this.update();
        }, 1000);
    };

    protected handleSelectContext = (): void => {
        this.messageService.info('Select Context clicked');
    };

    protected handleVoiceInput = (): void => {
        this.messageService.info('Voice Input clicked');
    };

    protected handleTabClick = (tab: EditorTab): void => {
        this.activeTabId = tab.id;
        this.update();
    };

    protected handleTabClose = (tab: EditorTab): void => {
        this.editorTabs = this.editorTabs.filter(t => t.id !== tab.id);
        if (this.activeTabId === tab.id && this.editorTabs.length > 0) {
            this.activeTabId = this.editorTabs[0].id;
        }
        this.update();
    };

    protected handleTerminalToggle = (): void => {
        this.terminalExpanded = !this.terminalExpanded;
        this.update();
    };

    protected handleCommandClick = (command: string): void => {
        this.messageService.info(`Executing command: ${command}`);
    };

    protected render(): React.ReactNode {
        return (
            <div className="spatial-main-container">
                <div className="spatial-app-window">
                    <div className="spatial-content-layout">
                        <VersionControlSidebar
                            stagedChanges={this.stagedChanges}
                            unstagedChanges={this.unstagedChanges}
                            commits={this.commits}
                            onFileClick={this.handleFileClick}
                            onCommitClick={this.handleCommitClick}
                        />
                        <EditorPanel
                            tabs={this.editorTabs}
                            activeTabId={this.activeTabId}
                            onTabClick={this.handleTabClick}
                            onTabClose={this.handleTabClose}
                        />
                        <AIAssistantSidebar
                            messages={this.chatMessages}
                            onSendMessage={this.handleSendMessage}
                            onSelectContext={this.handleSelectContext}
                            onVoiceInput={this.handleVoiceInput}
                        />
                    </div>
                    <TerminalPanel
                        workingDirectory={this.workingDirectory}
                        isExpanded={this.terminalExpanded}
                        onToggle={this.handleTerminalToggle}
                        onCommandClick={this.handleCommandClick}
                    />
                </div>
            </div>
        );
    }
}
