import { useState } from 'react';
import confetti from 'canvas-confetti';
import type { LandingPageConfig, ViewportMode, ApiConfig, DesignVibe, FontPairing } from './types/landingPage';
import { ARCHETYPES } from './data/archetypes';
import { generateLandingPage } from './services/aiEngine';
import { Header } from './components/studio/Header';
import { ControlPanel } from './components/studio/ControlPanel';
import { CanvasContainer } from './components/canvas/CanvasContainer';
import { CustomCursor } from './components/fx/CustomCursor';
import { NoiseOverlay } from './components/fx/NoiseOverlay';
import { ExportModal } from './components/studio/ExportModal';
import { ApiKeyModal } from './components/studio/ApiKeyModal';
import { InlineEditorModal } from './components/studio/InlineEditorModal';
import { AwwwardsAuditModal } from './components/studio/AwwwardsAuditModal';

export default function App() {
  // Initial default state loaded from Maison Atelier preset
  const [config, setConfig] = useState<LandingPageConfig>(ARCHETYPES[0].config);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Modals state
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [isApiKeyOpen, setIsApiKeyOpen] = useState<boolean>(false);
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);

  // API Config state
  const [apiConfig, setApiConfig] = useState<ApiConfig>({
    provider: 'gemini',
    apiKey: '',
    model: 'gemini-1.5-flash',
  });

  // Inline Editor state
  const [inlineEditorState, setInlineEditorState] = useState<{
    isOpen: boolean;
    elementId: string;
    fieldName: string;
    initialText: string;
  }>({
    isOpen: false,
    elementId: '',
    fieldName: '',
    initialText: '',
  });

  // Handle Preset Archetype selection
  const handleSelectArchetype = (archetypeId: string) => {
    const found = ARCHETYPES.find((a) => a.id === archetypeId);
    if (found) {
      setConfig(structuredClone(found.config));
    }
  };

  // Handle AI Landing Page Generation
  const handleGenerate = async (params: {
    prompt: string;
    brandName: string;
    industry: string;
    vibe: DesignVibe;
    fontPairing: FontPairing;
    accentColor: string;
  }) => {
    setIsGenerating(true);
    try {
      const generatedConfig = await generateLandingPage({
        ...params,
        customApiKey: apiConfig.apiKey ? apiConfig : undefined,
      });

      setConfig(generatedConfig);

      // Trigger celebrate confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e6c894', '#ffffff', '#b89759', '#a78bfa'],
      });
    } catch (err) {
      console.error('AI Generation Failed:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle inline live element selection
  const handleSelectElement = (elementId: string, currentText: string, fieldName: string) => {
    setInlineEditorState({
      isOpen: true,
      elementId,
      fieldName,
      initialText: currentText,
    });
  };

  // Save inline editor copy changes back to config
  const handleSaveInlineText = (elementId: string, fieldName: string, newText: string) => {
    const updatedSections = config.sections.map((sec) => {
      if (sec.id === elementId) {
        return { ...sec, [fieldName]: newText };
      }
      return sec;
    });

    setConfig({ ...config, sections: updatedSections });
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#09090b] text-[#f4f0ea] overflow-hidden selection:bg-[#e6c894] selection:text-[#09090b]">
      {/* Custom Grain Noise Overlay */}
      <NoiseOverlay intensity={config.effects.grainIntensity} />

      {/* Magnetic Cursor Follower */}
      <CustomCursor
        enabled={config.effects.enableCustomCursor}
        accentColor={config.palette.accent}
      />

      {/* Atelier Top Header */}
      <Header
        config={config}
        onOpenExport={() => setIsExportOpen(true)}
        onOpenApiKey={() => setIsApiKeyOpen(true)}
        onOpenAudit={() => setIsAuditOpen(true)}
        onSelectArchetype={handleSelectArchetype}
        hasApiKey={Boolean(apiConfig.apiKey && apiConfig.apiKey.length > 5)}
      />

      {/* Main Studio Body: Control Panel + Live Canvas */}
      <div className="flex-1 flex overflow-hidden relative">
        <ControlPanel
          config={config}
          onChangeConfig={setConfig}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          onSelectArchetype={handleSelectArchetype}
        />

        <CanvasContainer
          config={config}
          viewport={viewport}
          onViewportChange={setViewport}
          onSelectElement={handleSelectElement}
        />
      </div>

      {/* Modals */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        config={config}
      />

      <ApiKeyModal
        isOpen={isApiKeyOpen}
        onClose={() => setIsApiKeyOpen(false)}
        apiConfig={apiConfig}
        onSave={setApiConfig}
      />

      <AwwwardsAuditModal
        isOpen={isAuditOpen}
        onClose={() => setIsAuditOpen(false)}
        config={config}
        onApplyOptimization={(optimized) => {
          setConfig(optimized);
          setIsAuditOpen(false);
        }}
      />

      <InlineEditorModal
        isOpen={inlineEditorState.isOpen}
        onClose={() => setInlineEditorState((prev) => ({ ...prev, isOpen: false }))}
        elementId={inlineEditorState.elementId}
        fieldName={inlineEditorState.fieldName}
        initialText={inlineEditorState.initialText}
        onSave={handleSaveInlineText}
      />
    </div>
  );
}
