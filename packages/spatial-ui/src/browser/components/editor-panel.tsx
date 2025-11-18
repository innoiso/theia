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

import * as React from '@theia/core/shared/react';

export interface EditorTab {
    id: string;
    label: string;
    path: string;
    isDirty?: boolean;
}

export interface EditorPanelProps {
    tabs: EditorTab[];
    activeTabId: string;
    onTabClick?: (tab: EditorTab) => void;
    onTabClose?: (tab: EditorTab) => void;
    editorContent?: React.ReactNode;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
    tabs,
    activeTabId,
    onTabClick,
    onTabClose,
    editorContent
}) => {
    return (
        <main className="spatial-editor-panel">
            <div className="spatial-tabs">
                <div className="spatial-tabs-container">
                    {tabs.map(tab => (
                        <div
                            key={tab.id}
                            className={`spatial-tab ${tab.id === activeTabId ? 'active' : ''}`}
                            onClick={() => onTabClick?.(tab)}
                        >
                            <span className="spatial-tab-label">
                                {tab.isDirty ? '● ' : ''}{tab.label}
                            </span>
                            <span
                                className="spatial-icon spatial-tab-close"
                                onClick={e => {
                                    e.stopPropagation();
                                    onTabClose?.(tab);
                                }}
                            >
                                close
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="spatial-editor-content">
                {editorContent || (
                    <div style={{ color: 'rgba(255, 255, 255, 0.5)', padding: '2rem', textAlign: 'center' }}>
                        Monaco Editor will be embedded here
                    </div>
                )}
            </div>
        </main>
    );
};
