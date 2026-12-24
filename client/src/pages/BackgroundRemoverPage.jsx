import React, { useState, useRef } from 'react';
import {
  Layers,
  Upload,
  Download,
  Trash2,
  Sparkles,
  MoveHorizontal,
} from 'lucide-react';
import { ToolLayout } from '../components/common/ToolLayout';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useProject } from '../context/ProjectContext';
import { aiService } from '../services/aiService';

const MIN_GENERATION_DISPLAY_TIME = 600;

export const BackgroundRemoverPage = () => {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const { activeProject, addAssetToActiveProject } = useProject();

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [viewMode, setViewMode] = useState('compare'); // 'compare' | 'cutout' | 'original'
  const [sliderPos, setSliderPos] = useState(50);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const compareRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG, JPG, JPEG, WEBP).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size exceeds the 10MB limit.');
      return;
    }

    setError('');
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewUrl(reader.result);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const loadSample = () => {
    const sampleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <rect width="500" height="500" fill="#3b82f6"/>
      <circle cx="250" cy="220" r="110" fill="#f59e0b"/>
      <rect x="180" y="330" width="140" height="170" rx="30" fill="#10b981"/>
    </svg>`;
    const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(sampleSvg)}`;
    setPreviewUrl(dataUrl);
    setSelectedFile({ name: 'sample_portrait.png', size: 34000, type: 'image/png' });
    setResult(null);
    setError('');
  };

  const handleProcess = async (e) => {
    if (e) e.preventDefault();
    if (!previewUrl) {
      setError('Please upload an image first.');
      return;
    }

    setLoading(true);
    setError('');
    const startTime = Date.now();

    try {
      let payload;
      if (selectedFile instanceof File) {
        payload = new FormData();
        payload.append('image', selectedFile);
      } else {
        payload = {
          image: previewUrl,
          mimeType: 'image/png',
        };
      }

      const res = await aiService.removeBackground(payload);

      const elapsed = Date.now() - startTime;
      if (elapsed < MIN_GENERATION_DISPLAY_TIME) {
        await new Promise((r) => setTimeout(r, MIN_GENERATION_DISPLAY_TIME - elapsed));
      }

      if (res.success && res.data) {
        setResult(res.data);
        showToast(t('toastCutoutSuccess'), 'success');
      }
    } catch (err) {
      setError(err?.customMessage || err?.message || t('toastErrorGeneric'));
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result?.processedImageUrl) return;
    const a = document.createElement('a');
    a.href = result.processedImageUrl;
    a.download = `createforge-cutout-${Date.now()}.png`;
    a.click();
    showToast('Cutout PNG downloaded.', 'info');
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const leftPane = (
    <div className="space-y-4">
      <div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
          disabled={loading}
        />

        {previewUrl ? (
          <div className="p-4 rounded-2xl glass-panel space-y-3">
            <div className="flex items-center justify-between text-xs gap-2">
              <span className="font-semibold text-[#11152B] dark:text-[#F4F1FF] truncate">
                {selectedFile?.name || 'Selected Image'}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                  className="text-xs font-semibold text-[#6955E8] dark:text-[#67E8F9] hover:underline px-1.5"
                >
                  {t('bgReplace')}
                </button>
                <button
                  onClick={handleClear}
                  disabled={loading}
                  className="text-[#76709C] hover:text-rose-500 p-1 transition-colors"
                  title="Remove image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-44 rounded-xl bg-[#F4F1FF] dark:bg-[#11152B] flex items-center justify-center overflow-hidden border border-[#6955E8]/15 dark:border-[#C4B5FD]/15">
              <img
                src={previewUrl}
                alt="Source preview"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDraggingFile(true);
            }}
            onDragLeave={() => setIsDraggingFile(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDraggingFile(false);
              const file = e.dataTransfer?.files?.[0];
              if (file) {
                handleFileChange({ target: { files: [file] } });
              }
            }}
            className={`p-10 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all space-y-3 ${
              isDraggingFile
                ? 'border-[#6955E8] bg-[#6955E8]/10 scale-[1.01]'
                : 'border-[#6955E8]/25 dark:border-[#C4B5FD]/25 hover:border-[#6955E8] bg-white/60 dark:bg-[#171D3B]/60'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6955E8] to-[#27205C] text-white flex items-center justify-center mx-auto shadow-[0_8px_22px_-6px_rgba(105,85,232,0.55)]">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#11152B] dark:text-white font-display">
                {t('uploadPrompt')}
              </p>
              <p className="text-[11px] text-[#76709C] dark:text-[#C7C4E2] mt-1">
                {t('uploadFormatHint')}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-[#76709C] dark:text-[#C7C4E2]">
        <span>{t('bgTestImageHint')}</span>
        <button
          type="button"
          onClick={loadSample}
          disabled={loading}
          className="text-[#6955E8] dark:text-[#67E8F9] hover:underline font-semibold"
        >
          {t('bgLoadSample')}
        </button>
      </div>

      <Button
        onClick={handleProcess}
        disabled={loading || !previewUrl}
        loading={loading}
        className="w-full"
        icon={Sparkles}
      >
        {loading ? t('removingBg') : t('removeBgBtn')}
      </Button>
    </div>
  );

  const updateSlider = (clientX) => {
    if (!compareRef.current) return;
    const rect = compareRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, raw)));
  };

  const rightPane = (
    <div className="flex-1 flex flex-col justify-between space-y-4">
      {result || previewUrl ? (
        <div className="space-y-4 flex-1 flex flex-col">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/15">
            <div className="flex items-center bg-[#F4F1FF] dark:bg-[#11152B] p-1 rounded-full border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 text-xs select-none">
              {result && (
                <button
                  type="button"
                  onClick={() => setViewMode('compare')}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    viewMode === 'compare'
                      ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-xs'
                      : 'text-[#433D6B] dark:text-[#C7C4E2]'
                  }`}
                >
                  {t('bgTabCompare')}
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewMode('cutout')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  viewMode === 'cutout' || (!result && viewMode === 'compare')
                    ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-xs'
                    : 'text-[#433D6B] dark:text-[#C7C4E2]'
                }`}
              >
                {t('bgTabCutout')}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('original')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  viewMode === 'original'
                    ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-xs'
                    : 'text-[#433D6B] dark:text-[#C7C4E2]'
                }`}
              >
                {t('bgTabOriginal')}
              </button>
            </div>

            <div className="flex items-center gap-2">
              {result && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (activeProject) {
                        addAssetToActiveProject({
                          assetType: 'image',
                          title: selectedFile?.name ? `Cutout: ${selectedFile.name}` : 'Transparent PNG Cutout',
                          previewUrl: result.processedImageUrl,
                          content: result,
                        });
                      } else {
                        showToast('Select or create an active project to save.', 'info');
                      }
                    }}
                  >
                    {t('bgSaveProject')}
                  </Button>
                  <Button size="sm" icon={Download} onClick={handleDownload}>
                    {t('downloadCutoutBtn')}
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Transparent Cutout / Interactive Before-After Slider */}
          {result && viewMode === 'compare' ? (
            <div className="space-y-2.5 flex-1 flex flex-col">
              <div
                ref={compareRef}
                onPointerDown={(e) => {
                  setIsDraggingSlider(true);
                  e.currentTarget.setPointerCapture?.(e.pointerId);
                  updateSlider(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (isDraggingSlider) updateSlider(e.clientX);
                }}
                onPointerUp={() => setIsDraggingSlider(false)}
                onPointerCancel={() => setIsDraggingSlider(false)}
                className="relative flex-1 min-h-[380px] rounded-2xl bg-checkered border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 overflow-hidden select-none touch-none cursor-ew-resize"
              >
                {/* Cutout base layer */}
                <img
                  src={result.processedImageUrl}
                  alt="Transparent cutout"
                  className="absolute inset-0 w-full h-full object-contain p-4 pointer-events-none"
                />

                {/* Original clipped overlay */}
                <div
                  className="absolute inset-0 overflow-hidden bg-[#11152B]/10 pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={previewUrl}
                    alt="Original image"
                    className="w-full h-full object-contain p-4"
                  />
                </div>

                {/* Draggable Divider */}
                <div
                  className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#27205C] shadow-xl border border-[#C4B5FD] flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#11152B]/75 text-white backdrop-blur-md">
                  {t('bgTabOriginal')}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/90 text-[#27205C] backdrop-blur-md border border-[#6955E8]/20">
                  {t('bgTabCutout')}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-1">
                <span className="text-[11px] text-[#76709C] dark:text-[#C7C4E2]">
                  {t('bgDragHint')}
                </span>
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={Math.round(sliderPos)}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Before and after comparison"
                  className="w-28 accent-[#6955E8] cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center p-4 rounded-2xl bg-checkered border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 min-h-[380px] overflow-hidden shadow-inner">
              <img
                src={
                  viewMode === 'original'
                    ? previewUrl
                    : result
                    ? result.processedImageUrl
                    : previewUrl
                }
                alt="Cutout result"
                className="max-h-[380px] w-auto max-w-full object-contain drop-shadow-md transition-all duration-300"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <EmptyState
            icon={Layers}
            title={t('bgEmptyTitle')}
            description={t('bgEmptyDesc')}
          />
        </div>
      )}
    </div>
  );

  return (
    <ToolLayout
      title={t('bgRemoverTitle')}
      subtitle={t('bgRemoverSubtitle')}
      icon={Layers}
      hideWorkflow={true}
      leftPane={leftPane}
      rightPane={rightPane}
      isLoading={loading}
      loaderType="background"
      loadingTitle="✦ CreateForge is creating"
      loadingMessages={[
        'Reading source image structure',
        'Detecting primary subject contours',
        'Generating alpha transparency mask',
        'Exporting clean PNG cutout',
      ]}
      error={error}
      onClearError={() => setError('')}
      onRetry={() => handleProcess()}
    />
  );
};
