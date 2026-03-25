'use client';

import { MODEL_CONFIG, MODEL_KEYS, type ModelKey } from '@/lib/openrouter/models';

interface ModelSelectorProps {
    selectedModel: string;
    onModelChange: (model: string) => void;
    isSmartRoute: boolean;
    onSmartRouteChange: (enabled: boolean) => void;
}

export default function ModelSelector({
    selectedModel,
    onModelChange,
    isSmartRoute,
    onSmartRouteChange
}: ModelSelectorProps) {
    return (
        <div className="model-selector">
            {/* Smart Route Tab */}
            <button
                onClick={() => {
                    onSmartRouteChange(true);
                    onModelChange('smart-route');
                }}
                className={`model-tab smart-route ${isSmartRoute ? 'active' : ''}`}
            >
                <span>⚡</span>
                <span>Smart Route</span>
            </button>

            <div
                style={{
                    width: '1px',
                    height: '24px',
                    background: 'var(--border-color)',
                    margin: '0 0.25rem'
                }}
            />

            {/* Model Tabs */}
            {MODEL_KEYS.map((key) => {
                const model = MODEL_CONFIG[key];
                return (
                    <button
                        key={key}
                        onClick={() => {
                            onSmartRouteChange(false);
                            onModelChange(key);
                        }}
                        className={`model-tab ${!isSmartRoute && selectedModel === key ? 'active' : ''}`}
                        style={{
                            borderColor: !isSmartRoute && selectedModel === key ? model.color : undefined
                        }}
                    >
                        <span>{model.icon}</span>
                        <span>{model.name}</span>
                    </button>
                );
            })}
        </div>
    );
}
