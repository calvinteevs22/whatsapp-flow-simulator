import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Paperclip, Sparkles, Loader2, Film, RotateCcw, Check, Clock, ChevronDown } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';
import { useToast } from '../../context/ToastContext';
import { generateFlow, refineFlow } from '../../services/flowGenerator';
import { allIndustries, industryLabels } from '../../data/industryMeta';
import type { Industry, TemplateCategory, Message, BusinessProfile } from '../../types';

interface Attachment {
  file: File;
  preview: string;
  type: 'image' | 'video';
}

const LOADING_MESSAGES = [
  'Analyzing your content...',
  'Building message flow...',
  'Adding interactive elements...',
  'Optimizing for engagement...',
  'Finalizing your flow...',
];

const MAX_FILES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const PROMPT_HISTORY_KEY = 'ai-prompt-history';
const MAX_HISTORY = 10;

const TONE_OPTIONS = [
  { value: '', label: 'Auto' },
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'casual', label: 'Casual' },
  { value: 'playful', label: 'Playful' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'urgent', label: 'Urgent' },
];

const PRESET_PROMPTS = [
  { label: 'E-commerce Welcome', prompt: 'Create a welcome flow for an e-commerce store. Include a product catalog carousel with at least 3 products, quick reply buttons for browsing categories, and end with a special discount offer with a CTA link.' },
  { label: 'Appointment Booking', prompt: 'Create an appointment booking flow for a service business. Show available time slots as a list picker, confirm booking details, and send a confirmation with calendar link and phone support button.' },
  { label: 'Order Tracking', prompt: 'Create an order tracking update flow. Start with order shipped notification, include tracking details with a CTA link, offer delivery time options, and end with a cross-sell recommendation carousel.' },
  { label: 'Customer Support', prompt: 'Create a customer support FAQ flow. Present common issue categories as a list picker, provide automated responses with helpful links, and offer escalation to a human agent with a phone CTA button.' },
  { label: 'Product Launch', prompt: 'Create a product launch announcement flow. Build excitement with rich media, show product features in a carousel with images, include early bird pricing, and add a pre-order CTA button.' },
  { label: 'Payment Reminder', prompt: 'Create a payment reminder flow. Send a friendly invoice reminder with amount details, provide multiple payment options as buttons (link, phone), and include a receipt confirmation message.' },
];

type ConfirmAction = 'replace' | 'append' | null;
type ModalMode = 'compose' | 'refine';

const REFINE_CHIPS = [
  'Make shorter',
  'Add carousel',
  'More buttons',
  'Change tone',
  'Add images',
  'Make more professional',
];

function loadPromptHistory(): string[] {
  try {
    const saved = localStorage.getItem(PROMPT_HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function savePromptHistory(prompt: string) {
  try {
    const history = loadPromptHistory();
    const filtered = history.filter((p) => p !== prompt);
    const updated = [prompt, ...filtered].slice(0, MAX_HISTORY);
    localStorage.setItem(PROMPT_HISTORY_KEY, JSON.stringify(updated));
  } catch { /* ignore */ }
}

export default function AIFlowModal({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useFlow();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [industry, setIndustry] = useState<Industry | ''>('');
  const [category, setCategory] = useState<TemplateCategory | ''>('');
  const [tone, setTone] = useState('');
  const [messageCount, setMessageCount] = useState(6);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [loadingMessage, setLoadingMessage] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const pendingAction = useRef<ConfirmAction>(null);

  // Step 4: Refine mode state
  const [mode, setMode] = useState<ModalMode>('compose');
  const [generatedMessages, setGeneratedMessages] = useState<Message[]>([]);
  const [generatedProfile, setGeneratedProfile] = useState<BusinessProfile | null>(null);
  const [refinementInput, setRefinementInput] = useState('');

  // Step 5: Streaming state
  const [streamProgress, setStreamProgress] = useState('');
  const [streamedMessages, setStreamedMessages] = useState<Message[]>([]);

  const [promptHistory] = useState(loadPromptHistory);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const refinementRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Focus textarea on mount or mode change
  useEffect(() => {
    if (mode === 'compose') textareaRef.current?.focus();
    else refinementRef.current?.focus();
  }, [mode]);

  // Rotate loading messages
  useEffect(() => {
    if (!isGenerating) return;
    const interval = setInterval(() => {
      setLoadingMessage((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isGenerating) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGenerating, onClose]);

  const addFiles = useCallback((files: FileList | File[]) => {
    const newAttachments: Attachment[] = [];
    for (const file of Array.from(files)) {
      if (attachments.length + newAttachments.length >= MAX_FILES) break;
      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name} is too large (max 5MB)`);
        continue;
      }
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');
      if (!isImage && !isVideo) {
        setError(`${file.name} is not a supported file type`);
        continue;
      }
      newAttachments.push({
        file,
        preview: URL.createObjectURL(file),
        type: isImage ? 'image' : 'video',
      });
    }
    if (newAttachments.length > 0) {
      setAttachments((prev) => [...prev, ...newAttachments]);
      setError('');
    }
  }, [attachments.length]);

  const removeAttachment = (index: number) => {
    setAttachments((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Step 5: Stream-based generation
  const handleGenerateStream = async (genMode: 'replace' | 'append') => {
    setIsGenerating(true);
    setError('');
    setLoadingMessage(0);
    setStreamProgress('Starting...');
    setStreamedMessages([]);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const media = await Promise.all(
        attachments.map((a) => fileToBase64(a.file))
      );

      const res = await fetch('/api/generate-flow-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: description.trim(),
          media: media.length > 0 ? media : undefined,
          industry: industry || undefined,
          category: category || undefined,
          tone: tone || undefined,
          messageCount: messageCount,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Failed to generate flow' }));
        throw new Error(err.error || 'Failed to generate flow');
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('Streaming not supported');

      const decoder = new TextDecoder();
      let buffer = '';
      let finalResult: { messages: Message[]; businessProfile: BusinessProfile } | null = null;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const event = JSON.parse(line.slice(6));
            switch (event.type) {
              case 'progress':
                setStreamProgress(
                  event.stage === 'scraping' ? 'Analyzing website...' :
                  event.stage === 'generating' ? 'Generating...' :
                  event.stage === 'streaming' ? `Streaming (${event.tokens} chars)...` :
                  event.stage === 'parsing' ? 'Parsing response...' : ''
                );
                break;
              case 'message':
                setStreamedMessages((prev) => [...prev, event.data]);
                break;
              case 'done':
                finalResult = event.data;
                break;
              case 'error':
                throw new Error(event.error);
            }
          } catch (e) {
            if (e instanceof Error && e.message !== 'Unexpected end of JSON input') throw e;
          }
        }
      }

      if (!finalResult) throw new Error('No result received from stream');

      savePromptHistory(description.trim());

      // Enter refine mode instead of closing
      setGeneratedMessages(finalResult.messages);
      setGeneratedProfile(finalResult.businessProfile);

      if (genMode === 'append') {
        dispatch({ type: 'ADD_MESSAGES', messages: finalResult.messages });
      } else {
        dispatch({ type: 'SET_MESSAGES', messages: finalResult.messages });
        dispatch({ type: 'SET_BUSINESS_PROFILE', profile: finalResult.businessProfile });
      }

      setMode('refine');
      addToast('Flow generated successfully!', 'success');
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        addToast('Generation cancelled', 'info');
        return;
      }
      const message = err instanceof Error ? err.message : 'Failed to generate flow. Please try again.';
      setError(message);
    } finally {
      setIsGenerating(false);
      setStreamProgress('');
      abortControllerRef.current = null;
    }
  };

  // Fallback: non-streaming generation
  const handleGenerateBatch = async (genMode: 'replace' | 'append') => {
    setIsGenerating(true);
    setError('');
    setLoadingMessage(0);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const media = await Promise.all(
        attachments.map((a) => fileToBase64(a.file))
      );

      const result = await generateFlow({
        description: description.trim(),
        media: media.length > 0 ? media : undefined,
        industry: industry || undefined,
        category: category || undefined,
        tone: tone || undefined,
        messageCount: messageCount,
      }, controller.signal);

      savePromptHistory(description.trim());

      setGeneratedMessages(result.messages);
      setGeneratedProfile(result.businessProfile);

      if (genMode === 'append') {
        dispatch({ type: 'ADD_MESSAGES', messages: result.messages });
      } else {
        dispatch({ type: 'SET_MESSAGES', messages: result.messages });
        dispatch({ type: 'SET_BUSINESS_PROFILE', profile: result.businessProfile });
      }

      setMode('refine');
      addToast('Flow generated successfully!', 'success');
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        addToast('Generation cancelled', 'info');
        return;
      }
      const message = err instanceof Error ? err.message : 'Failed to generate flow. Please try again.';
      setError(message);
    } finally {
      setIsGenerating(false);
      abortControllerRef.current = null;
    }
  };

  const handleGenerate = async () => {
    if (!description.trim() || isGenerating) return;

    // If messages exist, show confirmation dialog
    if (state.messages.length > 0 && !showConfirm) {
      setShowConfirm(true);
      return;
    }

    const genMode = pendingAction.current || 'replace';
    setShowConfirm(false);
    pendingAction.current = null;

    // Try streaming first, fallback to batch
    try {
      await handleGenerateStream(genMode);
    } catch {
      await handleGenerateBatch(genMode);
    }
  };

  // Step 4: Refine handler
  const handleRefine = async () => {
    if (!refinementInput.trim() || isGenerating) return;

    setIsGenerating(true);
    setError('');
    setLoadingMessage(0);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const result = await refineFlow({
        messages: generatedMessages,
        businessProfile: generatedProfile!,
        refinement: refinementInput.trim(),
      }, controller.signal);

      setGeneratedMessages(result.messages);
      setGeneratedProfile(result.businessProfile);

      dispatch({ type: 'SET_MESSAGES', messages: result.messages });
      dispatch({ type: 'SET_BUSINESS_PROFILE', profile: result.businessProfile });

      setRefinementInput('');
      addToast('Flow refined successfully!', 'success');
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        addToast('Refinement cancelled', 'info');
        return;
      }
      const message = err instanceof Error ? err.message : 'Failed to refine flow. Please try again.';
      setError(message);
    } finally {
      setIsGenerating(false);
      abortControllerRef.current = null;
    }
  };

  const handleCancel = () => {
    if (isGenerating && abortControllerRef.current) {
      abortControllerRef.current.abort();
    } else {
      onClose();
    }
  };

  const handleConfirmAction = (action: 'replace' | 'append') => {
    pendingAction.current = action;
    handleGenerate();
  };

  const handleDone = () => {
    navigate('/builder');
    onClose();
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  }, [addFiles]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  // Count message types for summary
  const messageSummary = generatedMessages.length > 0 ? {
    total: generatedMessages.length,
    business: generatedMessages.filter((m) => m.sender === 'business').length,
    user: generatedMessages.filter((m) => m.sender === 'user').length,
    types: [...new Set(generatedMessages.map((m) => m.type))],
  } : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={!isGenerating ? onClose : undefined}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                {mode === 'compose' ? 'Describe Your Flow' : 'Refine Your Flow'}
              </h2>
              <p className="text-xs text-gray-500">
                {mode === 'compose'
                  ? 'AI will create a WhatsApp conversation for you'
                  : 'Iterate on the generated flow'
                }
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isGenerating}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {mode === 'compose' ? (
            <>
              {/* Step 9: Prompt presets */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Quick Start
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_PROMPTS.map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => setDescription(preset.prompt)}
                      disabled={isGenerating}
                      className="px-2.5 py-1 text-xs bg-purple-50 text-purple-700 rounded-full hover:bg-purple-100 transition-colors disabled:opacity-50"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 9: Recent prompts */}
              {promptHistory.length > 0 && (
                <div>
                  <button
                    onClick={() => setShowHistory(!showHistory)}
                    className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-1.5"
                  >
                    <Clock size={14} />
                    Recent Prompts
                    <ChevronDown size={14} className={`transition-transform ${showHistory ? 'rotate-180' : ''}`} />
                  </button>
                  {showHistory && (
                    <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
                      {promptHistory.map((prompt, i) => (
                        <button
                          key={i}
                          onClick={() => { setDescription(prompt); setShowHistory(false); }}
                          className="text-left px-3 py-1.5 text-xs text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors truncate"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Description textarea */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Flow Description
                </label>
                <textarea
                  ref={textareaRef}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleGenerate();
                    }
                  }}
                  placeholder={`Describe the WhatsApp conversation you want to build...\n\nFor example:\n- A welcome message from 'FreshMart' grocery store\n- Show a product catalog with images\n- Include order options with quick reply buttons\n- End with a discount offer and payment link`}
                  rows={6}
                  disabled={isGenerating}
                  className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 transition-all disabled:opacity-50 disabled:bg-gray-50"
                />
                <p className="mt-1 text-xs text-gray-400">
                  Press {navigator.platform.includes('Mac') ? 'Cmd' : 'Ctrl'}+Enter to generate.
                </p>
              </div>

              {/* File attachments */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Attach Media <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => !isGenerating && fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-purple-300 hover:bg-purple-50/30 transition-all"
                >
                  <Paperclip size={20} className="mx-auto text-gray-400 mb-1" />
                  <p className="text-sm text-gray-500">
                    Drop images or videos here or <span className="text-purple-600 font-medium">browse</span>
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Max {MAX_FILES} files, 5MB each</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={(e) => {
                    if (e.target.files) addFiles(e.target.files);
                    e.target.value = '';
                  }}
                  className="hidden"
                />

                {/* Attachment previews */}
                {attachments.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {attachments.map((att, i) => (
                      <div key={i} className="relative group">
                        <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
                          {att.type === 'image' ? (
                            <img src={att.preview} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                              <Film size={20} className="text-gray-400" />
                            </div>
                          )}
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); removeAttachment(i); }}
                          className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Options row: Industry, Category, Tone */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Industry <span className="font-normal text-gray-400">(opt.)</span>
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value as Industry | '')}
                    disabled={isGenerating}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 disabled:opacity-50"
                  >
                    <option value="">Auto-detect</option>
                    {allIndustries.map((ind) => (
                      <option key={ind} value={ind}>{industryLabels[ind]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Category <span className="font-normal text-gray-400">(opt.)</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TemplateCategory | '')}
                    disabled={isGenerating}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 disabled:opacity-50"
                  >
                    <option value="">Auto-detect</option>
                    <option value="marketing">Marketing</option>
                    <option value="utility">Utility</option>
                    <option value="authentication">Authentication</option>
                  </select>
                </div>
                {/* Step 8: Tone control */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Tone <span className="font-normal text-gray-400">(opt.)</span>
                  </label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    disabled={isGenerating}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 disabled:opacity-50"
                  >
                    {TONE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 8: Message count slider */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Message Count: <span className="text-purple-600">{messageCount}</span>
                </label>
                <input
                  type="range"
                  min={3}
                  max={12}
                  value={messageCount}
                  onChange={(e) => setMessageCount(parseInt(e.target.value))}
                  disabled={isGenerating}
                  className="w-full accent-purple-600"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>3</span>
                  <span>12</span>
                </div>
              </div>

              {/* Step 5: Streaming preview */}
              {streamedMessages.length > 0 && isGenerating && (
                <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                  <p className="text-xs font-medium text-gray-500">{streamProgress}</p>
                  {streamedMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`text-xs px-3 py-2 rounded-lg ${
                        msg.sender === 'business'
                          ? 'bg-white border border-gray-200 text-gray-700'
                          : 'bg-green-50 border border-green-200 text-green-800 ml-8'
                      }`}
                    >
                      <span className="font-medium">{msg.sender === 'business' ? 'Business' : 'User'}:</span>{' '}
                      {msg.content?.substring(0, 80)}{msg.content?.length > 80 ? '...' : ''}
                    </div>
                  ))}
                </div>
              )}

              {/* Loading progress (non-streaming fallback) */}
              {isGenerating && streamedMessages.length === 0 && streamProgress && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Loader2 size={14} className="animate-spin" />
                    {streamProgress}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Step 4: Refine mode */
            <>
              {/* Generated flow summary */}
              {messageSummary && (
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Check size={16} className="text-green-600" />
                    <h3 className="text-sm font-semibold text-gray-900">Flow Generated</h3>
                    {generatedProfile && (
                      <span className="text-xs text-gray-500">— {generatedProfile.name}</span>
                    )}
                  </div>
                  <div className="flex gap-3 text-xs text-gray-600">
                    <span>{messageSummary.total} messages</span>
                    <span>{messageSummary.business} business</span>
                    <span>{messageSummary.user} user</span>
                    <span>Types: {messageSummary.types.join(', ')}</span>
                  </div>
                </div>
              )}

              {/* Mini message preview */}
              <div className="max-h-40 overflow-y-auto space-y-1.5 bg-gray-50 rounded-xl p-3">
                {generatedMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`text-xs px-3 py-2 rounded-lg ${
                      msg.sender === 'business'
                        ? 'bg-white border border-gray-200 text-gray-700'
                        : 'bg-green-50 border border-green-200 text-green-800 ml-8'
                    }`}
                  >
                    <span className="font-medium">{msg.sender === 'business' ? 'Business' : 'User'}:</span>{' '}
                    {msg.content?.substring(0, 100)}{msg.content?.length > 100 ? '...' : ''}
                    {msg.type !== 'text' && (
                      <span className="ml-1 text-purple-500">[{msg.type}]</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick-action chips */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Quick Actions
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {REFINE_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      onClick={() => setRefinementInput(chip)}
                      disabled={isGenerating}
                      className="px-2.5 py-1 text-xs bg-gray-100 text-gray-600 rounded-full hover:bg-purple-50 hover:text-purple-700 transition-colors disabled:opacity-50"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Refinement input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  What would you like to change?
                </label>
                <textarea
                  ref={refinementRef}
                  value={refinementInput}
                  onChange={(e) => setRefinementInput(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                      e.preventDefault();
                      handleRefine();
                    }
                  }}
                  placeholder="e.g., Add a carousel with 3 products, make the tone more casual, add a discount code..."
                  rows={3}
                  disabled={isGenerating}
                  className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-400 transition-all disabled:opacity-50 disabled:bg-gray-50"
                />
              </div>
            </>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex items-center justify-between rounded-b-2xl">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isGenerating ? 'Stop' : 'Cancel'}
          </button>

          <div className="flex items-center gap-2">
            {mode === 'refine' && (
              <>
                <button
                  onClick={() => { setMode('compose'); setError(''); }}
                  disabled={isGenerating}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                >
                  <RotateCcw size={14} />
                  New Flow
                </button>
                <button
                  onClick={handleDone}
                  disabled={isGenerating}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  <Check size={14} />
                  Done
                </button>
              </>
            )}

            <button
              onClick={mode === 'compose' ? handleGenerate : handleRefine}
              disabled={
                mode === 'compose'
                  ? !description.trim() || isGenerating
                  : !refinementInput.trim() || isGenerating
              }
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {LOADING_MESSAGES[loadingMessage]}
                </>
              ) : mode === 'compose' ? (
                <>
                  <Sparkles size={16} />
                  Generate Flow
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Refine
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Replace/Append confirmation dialog */}
      {showConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowConfirm(false)} />
          <div className="relative bg-white rounded-xl shadow-xl max-w-sm w-full mx-4 animate-fade-in">
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <h3 className="font-semibold text-gray-900 text-sm">Existing Flow Detected</h3>
              <button onClick={() => setShowConfirm(false)} className="text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            </div>
            <p className="px-4 text-sm text-gray-600">
              You have {state.messages.length} message{state.messages.length !== 1 ? 's' : ''} in your current flow. What would you like to do?
            </p>
            <div className="flex flex-col gap-2 px-4 py-4">
              <button
                onClick={() => handleConfirmAction('replace')}
                className="w-full px-3 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Replace Current Flow
              </button>
              <button
                onClick={() => handleConfirmAction('append')}
                className="w-full px-3 py-2 text-sm bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Append to Current Flow
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="w-full px-3 py-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
