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

export interface ChatMessage {
    sender: string;
    text: string;
    avatarUrl: string;
    isAI?: boolean;
}

export interface AIAssistantSidebarProps {
    messages: ChatMessage[];
    onSendMessage?: (message: string) => void;
    onSelectContext?: () => void;
    onVoiceInput?: () => void;
}

export const AIAssistantSidebar: React.FC<AIAssistantSidebarProps> = ({
    messages,
    onSendMessage,
    onSelectContext,
    onVoiceInput
}) => {
    const [inputValue, setInputValue] = React.useState('');

    const handleSend = React.useCallback(() => {
        if (inputValue.trim() && onSendMessage) {
            onSendMessage(inputValue);
            setInputValue('');
        }
    }, [inputValue, onSendMessage]);

    const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    }, [handleSend]);

    return (
        <aside className="spatial-sidebar-right">
            <div className="spatial-sidebar-header">
                <h3 className="spatial-sidebar-title">AI Assistant</h3>
            </div>

            <div className="spatial-chat-area">
                {messages.map((message, index) => (
                    <div key={index} className="spatial-message">
                        <div
                            className="spatial-avatar"
                            style={{ backgroundImage: `url(${message.avatarUrl})` }}
                        />
                        <div className="spatial-message-content">
                            <p className="spatial-message-sender">{message.sender}</p>
                            <p className="spatial-message-text">{message.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="spatial-input-area">
                <div className="spatial-input-wrapper">
                    <textarea
                        className="spatial-textarea"
                        placeholder="Ask the AI assistant..."
                        rows={2}
                        value={inputValue}
                        onChange={e => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        className="spatial-send-button"
                        onClick={handleSend}
                    >
                        <span className="spatial-icon">send</span>
                    </button>
                </div>

                <div className="spatial-button-grid">
                    <button
                        className="spatial-button spatial-button-secondary"
                        onClick={onSelectContext}
                    >
                        <span className="spatial-icon">add_box</span>
                        Select Context
                    </button>
                    <button
                        className="spatial-button spatial-button-primary"
                        onClick={onVoiceInput}
                    >
                        <span className="spatial-icon">mic</span>
                        Voice Input
                    </button>
                </div>
            </div>
        </aside>
    );
};
