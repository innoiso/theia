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

export interface TerminalPanelProps {
    workingDirectory: string;
    isExpanded?: boolean;
    onToggle?: () => void;
    onCommandClick?: (command: string) => void;
    terminalContent?: React.ReactNode;
}

export const TerminalPanel: React.FC<TerminalPanelProps> = ({
    workingDirectory,
    isExpanded = false,
    onToggle,
    onCommandClick,
    terminalContent
}) => {
    const commonCommands = ['npm install', 'git push', 'npm run dev', 'npm test'];

    return (
        <footer className="spatial-terminal-panel">
            <div className="spatial-terminal-header" onClick={onToggle}>
                <div className="spatial-terminal-info">
                    <h4 className="spatial-terminal-title">Terminal</h4>
                    <p className="spatial-terminal-path">{workingDirectory}</p>
                </div>
                <span className="spatial-icon">
                    {isExpanded ? 'expand_more' : 'expand_less'}
                </span>
            </div>

            {isExpanded && (
                <div className="spatial-terminal-content">
                    {terminalContent || (
                        <>
                            <div className="spatial-terminal-commands">
                                {commonCommands.map(cmd => (
                                    <button
                                        key={cmd}
                                        className="spatial-terminal-command"
                                        onClick={() => onCommandClick?.(cmd)}
                                    >
                                        {cmd}
                                    </button>
                                ))}
                            </div>
                            <div style={{ marginTop: '1rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                                Terminal output will appear here
                            </div>
                        </>
                    )}
                </div>
            )}
        </footer>
    );
};
