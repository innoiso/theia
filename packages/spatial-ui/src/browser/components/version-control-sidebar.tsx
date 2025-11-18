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

export interface FileChange {
    path: string;
    status: 'M' | 'A' | 'D' | 'U';
    staged?: boolean;
}

export interface Commit {
    message: string;
    author: string;
    timestamp: string;
    avatarUrl: string;
}

export interface VersionControlSidebarProps {
    stagedChanges: FileChange[];
    unstagedChanges: FileChange[];
    commits: Commit[];
    onFileClick?: (file: FileChange) => void;
    onCommitClick?: (commit: Commit) => void;
}

export const VersionControlSidebar: React.FC<VersionControlSidebarProps> = ({
    stagedChanges,
    unstagedChanges,
    commits,
    onFileClick,
    onCommitClick
}) => {
    const getStatusIcon = (status: string, staged: boolean): JSX.Element => {
        if (staged) {
            return <span className="spatial-icon spatial-icon-green">add</span>;
        }
        switch (status) {
            case 'M':
                return <span className="spatial-icon spatial-icon-yellow">edit</span>;
            case 'A':
                return <span className="spatial-icon spatial-icon-green">add</span>;
            case 'D':
                return <span className="spatial-icon" style={{ color: '#ef4444' }}>delete</span>;
            default:
                return <span className="spatial-icon spatial-icon-yellow">edit</span>;
        }
    };

    const renderFileItem = (file: FileChange): JSX.Element => (
        <li
            key={file.path}
            className="spatial-file-item"
            onClick={() => onFileClick?.(file)}
        >
            <span className="spatial-file-info">
                {getStatusIcon(file.status, file.staged || false)}
                {file.path}
            </span>
            <span className="spatial-file-status">{file.status}</span>
        </li>
    );

    return (
        <aside className="spatial-sidebar-left">
            <div className="spatial-sidebar-header">
                <h2 className="spatial-sidebar-title">Version Control</h2>
            </div>
            <div className="spatial-sidebar-content">
                {/* Staged Changes */}
                <div>
                    <h3 className="spatial-section-title">
                        Staged Changes ({stagedChanges.length})
                    </h3>
                    <ul className="spatial-file-list">
                        {stagedChanges.map(renderFileItem)}
                    </ul>
                </div>

                {/* Unstaged Changes */}
                <div>
                    <h3 className="spatial-section-title">
                        Changes ({unstagedChanges.length})
                    </h3>
                    <ul className="spatial-file-list">
                        {unstagedChanges.map(renderFileItem)}
                    </ul>
                </div>

                {/* Commit History */}
                <div>
                    <h3 className="spatial-section-title">Commit History</h3>
                    <div className="spatial-commit-list">
                        {commits.map((commit, index) => (
                            <div
                                key={index}
                                className="spatial-commit-item"
                                onClick={() => onCommitClick?.(commit)}
                            >
                                <div
                                    className="spatial-commit-avatar"
                                    style={{ backgroundImage: `url(${commit.avatarUrl})` }}
                                />
                                <div className="spatial-commit-info">
                                    <p className="spatial-commit-message">{commit.message}</p>
                                    <p className="spatial-commit-meta">
                                        {commit.author} committed {commit.timestamp}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    );
};
