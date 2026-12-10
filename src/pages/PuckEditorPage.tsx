import { useState } from 'react';
import { Puck } from '@puckeditor/core';
import '@puckeditor/core/puck.css';
import { puckConfig } from '../puck/puckConfig';
import {
  loadPuckData,
  resetPuckData,
  savePuckData,
  type VintzPageData,
} from '../puck/puckStorage';

interface PuckEditorPageProps {
  onNavigateLive: () => void;
}

export default function PuckEditorPage({ onNavigateLive }: PuckEditorPageProps) {
  const [editorKey, setEditorKey] = useState(0);
  const [initialData, setInitialData] = useState<VintzPageData>(() =>
    loadPuckData()
  );
  const [savedToast, setSavedToast] = useState(false);

  const handlePublish = (data: VintzPageData) => {
    savePuckData(data);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      'Reset katalog kembali ke layout default VINTZ?'
    );
    if (!confirmed) return;
    const fresh = resetPuckData();
    setInitialData(fresh);
    setEditorKey((k) => k + 1);
  };

  return (
    <div className="vintz-puck-editor-shell">
      <Puck
        key={editorKey}
        config={puckConfig}
        data={initialData}
        headerTitle="VINTZ Catalog Studio"
        headerPath="/"
        iframe={{
          enabled: true,
          syncHostStyles: true,
          waitForStyles: true,
        }}
        onPublish={handlePublish}
        renderHeaderActions={({ state }) => (
          <div className="vintz-puck-header-actions">
            {savedToast && (
              <span className="vintz-puck-saved-badge">Published ✓</span>
            )}
            <button
              type="button"
              className="vintz-puck-btn vintz-puck-btn--ghost"
              onClick={handleReset}
            >
              Reset Default
            </button>
            <button
              type="button"
              className="vintz-puck-btn vintz-puck-btn--secondary"
              onClick={onNavigateLive}
            >
              View Live ↗
            </button>
            <button
              type="button"
              className="vintz-puck-btn vintz-puck-btn--primary"
              onClick={() => handlePublish(state.data as VintzPageData)}
            >
              Publish
            </button>
          </div>
        )}
      />
    </div>
  );
}
