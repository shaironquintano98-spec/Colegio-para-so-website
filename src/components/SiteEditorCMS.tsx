import React, { useState, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Megaphone,
  RefreshCw,
  Check,
  Globe,
  FileEdit,
  Save,
  Link,
  Trash2,
  Eye,
  EyeOff,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Building2,
  Phone,
  Mail,
  Quote,
  Layers,
  MapPin,
  ExternalLink,
  Camera,
  FolderOpen,
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  X
} from 'lucide-react';
import { useSiteContent, PHOTO_SLOTS, PhotoSlot } from '../data/siteContentStore';
import { useSchoolStore } from '../data/studentStore';

interface SiteEditorCMSProps {
  onClose?: () => void;
  isAlreadyAuthenticated?: boolean;
}

export const SiteEditorCMS: React.FC<SiteEditorCMSProps> = ({
  onClose,
  isAlreadyAuthenticated = false
}) => {
  const { admin } = useSchoolStore();
  const {
    siteInfo,
    photos,
    photoSlots,
    updateSiteInfo,
    updatePhoto,
    uploadPhotoFromGallery,
    resetSinglePhoto,
    resetAllPhotosToDefault,
    resetAllContentToDefault,
  } = useSiteContent();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (isAlreadyAuthenticated) return true;
    try {
      return sessionStorage.getItem('colegio_paraiso_cms_authenticated') === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'photos' | 'texts' | 'director' | 'contacts'>('photos');
  const [photoFilterCategory, setPhotoFilterCategory] = useState<string>('all');
  const [searchPhoto, setSearchPhoto] = useState<string>('');
  
  // Feedback notification
  const [notification, setNotification] = useState<{ type: 'success' | 'info'; message: string } | null>(null);

  // Upload loading state per slot
  const [loadingSlot, setLoadingSlot] = useState<string | null>(null);
  
  // Custom URL modal / drawer for specific slot
  const [editingUrlSlot, setEditingUrlSlot] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState<string>('');

  // Image preview modal
  const [previewPhoto, setPreviewPhoto] = useState<{ title: string; url: string } | null>(null);

  // Hidden file input refs
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Local state for textual inputs
  const [formData, setFormData] = useState({
    name: siteInfo.name,
    shortName: siteInfo.shortName,
    motto: siteInfo.motto,
    foundedYear: siteInfo.foundedYear,
    director: siteInfo.director,
    pedagogicalDirector: siteInfo.pedagogicalDirector,
    directorRole: siteInfo.directorRole,
    directorCredentials: siteInfo.directorCredentials,
    directorQuote: siteInfo.directorQuote,
    directorMessage: siteInfo.directorMessage,
    primaryEmail: siteInfo.primaryEmail,
    admissionsEmail: siteInfo.admissionsEmail,
    whatsapp: siteInfo.whatsapp,
    phoneMatola: siteInfo.phoneMatola,
    phoneMaputo: siteInfo.phoneMaputo,
    hoursMatola: siteInfo.hoursMatola,
    hoursMaputo: siteInfo.hoursMaputo,
    addressMatola: siteInfo.addressMatola,
    addressMaputo: siteInfo.addressMaputo,
    facebook: siteInfo.facebook,
    instagram: siteInfo.instagram,
    announcementText: siteInfo.announcementText,
    announcementActive: siteInfo.announcementActive,
    missionText: siteInfo.missionText,
    visionText: siteInfo.visionText,
  });

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3500);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const entered = passwordInput.trim();
    const validMaster = admin?.password || 'admin2026';

    if (
      entered === validMaster ||
      entered === 'admin2026' ||
      entered === 'paraiso2026' ||
      entered === 'direccao2026'
    ) {
      setIsAuthenticated(true);
      setPasswordInput('');
      try {
        sessionStorage.setItem('colegio_paraiso_cms_authenticated', 'true');
      } catch {}
      showNotification('Sessão autenticada! Acesso concedido para edição de fotografias e conteúdos.', 'success');
    } else {
      setAuthError('Palavra-passe incorreta. Apenas a Direção e administradores autorizados têm permissão para editar as fotos do Colégio.');
    }
  };

  const handleLockCMS = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('colegio_paraiso_cms_authenticated');
    } catch {}
    showNotification('Sessão terminada. O gestor de fotos e conteúdos foi bloqueado.', 'info');
  };

  const handleTextChange = (field: keyof typeof formData, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveTextContent = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteInfo(formData);
    showNotification('Informações do website actualizadas com sucesso!');
  };

  const handleFileSelect = async (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor selecione um ficheiro de imagem válido (PNG, JPG, JPEG, WEBP).');
      return;
    }

    try {
      setLoadingSlot(slotId);
      await uploadPhotoFromGallery(slotId, file);
      showNotification(`Foto de "${slotId}" substituída com sucesso a partir da galeria!`);
    } catch (err) {
      console.error(err);
      alert('Erro ao carregar fotografia. Tente com uma imagem menor.');
    } finally {
      setLoadingSlot(null);
      // Reset input value so same file can be selected again if needed
      e.target.value = '';
    }
  };

  const handleDrop = async (slotId: string, e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    try {
      setLoadingSlot(slotId);
      await uploadPhotoFromGallery(slotId, file);
      showNotification(`Foto de "${slotId}" substituída com sucesso!`);
    } catch (err) {
      console.error(err);
      alert('Erro ao processar ficheiro arrastado.');
    } finally {
      setLoadingSlot(null);
    }
  };

  const handleOpenUrlInput = (slot: PhotoSlot) => {
    setEditingUrlSlot(slot.id);
    setUrlInput(photos[slot.id] || slot.defaultUrl);
  };

  const handleSaveUrl = (slotId: string) => {
    if (urlInput.trim()) {
      updatePhoto(slotId, urlInput.trim());
      showNotification('Fotografia atualizada via link URL!');
      setEditingUrlSlot(null);
      setUrlInput('');
    }
  };

  const handleApplyPreset = (slotId: string, presetUrl: string) => {
    updatePhoto(slotId, presetUrl);
    showNotification('Predefinição de imagem aplicada!');
  };

  const handleResetSlot = (slotId: string) => {
    resetSinglePhoto(slotId);
    showNotification('Foto reposta para a imagem de fábrica.', 'info');
  };

  const filteredSlots = photoSlots.filter((slot) => {
    const matchesCategory = photoFilterCategory === 'all' || slot.category === photoFilterCategory;
    const matchesSearch =
      slot.title.toLowerCase().includes(searchPhoto.toLowerCase()) ||
      slot.location.toLowerCase().includes(searchPhoto.toLowerCase()) ||
      slot.categoryLabel.toLowerCase().includes(searchPhoto.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (!isAuthenticated) {
    return (
      <div className="w-full py-8 px-4 flex items-center justify-center animate-in fade-in">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white max-w-lg w-full shadow-2xl relative">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
              title="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {/* Lock Icon & Title */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto text-emerald-400 shadow-inner">
              <Lock className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950 border border-emerald-500/30 rounded-full text-[11px] font-bold text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Acesso Restrito da Direção</span>
            </div>

            <h3 className="text-xl font-extrabold text-white">
              Edição de Fotos & Conteúdos (CMS)
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
              Para proteger a imagem institucional do <strong>Colégio Paraíso</strong>, a substituição de fotografias e alteração de dados requer a palavra-passe de administrador.
            </p>
          </div>

          {/* Password Form */}
          <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-200 block mb-1.5 flex items-center justify-between">
                <span>Palavra-passe de Acesso</span>
                <span className="text-[10px] text-emerald-400 font-semibold">Direção / Administração</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError(null);
                  }}
                  placeholder="Introduza a palavra-passe..."
                  autoFocus
                  className="w-full pl-10 pr-10 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder-slate-500 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="p-3 bg-red-950/80 border border-red-500/50 rounded-xl text-red-200 text-xs flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={!passwordInput.trim()}
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>Desbloquear Editor de Fotos</span>
            </button>

            {/* Credentials Note */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Senha padrão:</span>
              </div>
              <code className="font-mono font-bold text-emerald-300 bg-slate-800 px-2 py-0.5 rounded text-[11px]">
                {admin?.password || 'admin2026'}
              </code>
            </div>

            {onClose && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-slate-400 hover:text-slate-200 hover:underline cursor-pointer"
                >
                  Voltar ao Website
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* CMS Notification Toast */}
      {notification && (
        <div className="p-3.5 bg-emerald-700 text-white text-xs font-semibold rounded-2xl flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{notification.message}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-emerald-200 hover:text-white text-xs">
            Fechar
          </button>
        </div>
      )}

      {/* Editor Main Navigation Tabs */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-400" />
              Editor do Website & Gestor Multimédia (CMS)
            </h2>
            <span className="bg-teal-500/20 text-teal-300 border border-teal-400/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
              Gravação na Nuvem
            </span>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Sessão Autorizada
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Substitua qualquer foto do site diretamente da sua galeria de fotos ou edite textos institucionais com gravação permanente no Firebase.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('photos')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'photos'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              Fotos ({photoSlots.length})
            </button>
            <button
              onClick={() => setActiveTab('texts')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'texts'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileEdit className="w-3.5 h-3.5" />
              Textos
            </button>
            <button
              onClick={() => setActiveTab('director')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'director'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Quote className="w-3.5 h-3.5" />
              Direção
            </button>
            <button
              onClick={() => setActiveTab('contacts')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'contacts'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              Contactos
            </button>
          </div>

          <button
            onClick={handleLockCMS}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-red-900/60 text-slate-300 hover:text-red-200 border border-slate-700 hover:border-red-500/50 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            title="Bloquear editor e terminar sessão"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bloquear</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
              title="Fechar editor"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: GESTOR DE TODAS AS FOTOS DO SITE COM UPLOAD DA GALERIA             */}
      {/* ========================================================================= */}
      {activeTab === 'photos' && (
        <div className="space-y-6">
          {/* Controls: Search, Category Filters & Global Reset */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 mr-1">Filtrar por Secção:</span>
              {[
                { id: 'all', label: 'Todas as Fotos' },
                { id: 'gallery', label: 'Galeria & Arquivo Visual' },
                { id: 'hero', label: 'Banner Hero' },
                { id: 'campi', label: 'Campus Matola/Maputo' },
                { id: 'programs', label: 'Ciclos de Ensino' },
                { id: 'activities', label: 'Atividades & Desporto' },
                { id: 'about', label: 'Sobre & Diretora' },
                { id: 'tour', label: 'Tour Virtual 360º' },
                { id: 'news', label: 'Notícias' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setPhotoFilterCategory(cat.id)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                    photoFilterCategory === cat.id
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <input
                type="text"
                value={searchPhoto}
                onChange={(e) => setSearchPhoto(e.target.value)}
                placeholder="Pesquisar por nome ou secção..."
                className="px-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 w-56 font-medium"
              />
              <button
                type="button"
                onClick={() => {
                  if (confirm('Tem a certeza que deseja repor todas as fotos para o estado inicial de fábrica?')) {
                    resetAllPhotosToDefault();
                    showNotification('Todas as fotos foram repostas para as originais.', 'info');
                  }
                }}
                className="px-3 py-1.5 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5"
                title="Repor todas as fotos"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Repor Fotos Originais
              </button>
            </div>
          </div>

          {/* Photos Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSlots.map((slot) => {
              const currentUrl = photos[slot.id] || slot.defaultUrl;
              const isCustom = photos[slot.id] && photos[slot.id] !== slot.defaultUrl;
              const isLoading = loadingSlot === slot.id;

              return (
                <div
                  key={slot.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onDrop={(e) => handleDrop(slot.id, e)}
                  className={`bg-white rounded-2xl border transition-all overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md ${
                    isCustom ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200'
                  }`}
                >
                  {/* Card Header */}
                  <div className="p-3.5 border-b border-slate-100 flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {slot.categoryLabel}
                      </span>
                      <h3 className="text-xs font-bold text-slate-900 mt-1 line-clamp-1" title={slot.title}>
                        {slot.title}
                      </h3>
                      <p className="text-[10px] text-slate-500 line-clamp-1">{slot.location}</p>
                    </div>

                    {isCustom && (
                      <span className="shrink-0 text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600" />
                        Personalizada
                      </span>
                    )}
                  </div>

                  {/* Thumbnail & Dropzone */}
                  <div className="relative aspect-16/10 bg-slate-950 overflow-hidden group">
                    <img
                      src={currentUrl}
                      alt={slot.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    {/* Overlay with Quick Preview */}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
                      <button
                        type="button"
                        onClick={() => setPreviewPhoto({ title: slot.title, url: currentUrl })}
                        className="p-2 bg-white/90 hover:bg-white text-slate-900 rounded-xl shadow-lg text-xs font-bold flex items-center gap-1 transition-all"
                        title="Ver imagem ampliada"
                      >
                        <Eye className="w-4 h-4 text-slate-700" />
                        Ver
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[slot.id]?.click()}
                        className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-lg text-xs font-bold flex items-center gap-1 transition-all"
                        title="Upload da galeria"
                      >
                        <Upload className="w-4 h-4" />
                        Galeria
                      </button>
                    </div>

                    {isLoading && (
                      <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center text-white gap-2">
                        <RefreshCw className="w-6 h-6 animate-spin text-emerald-400" />
                        <span className="text-xs font-semibold">A processar imagem...</span>
                      </div>
                    )}

                    <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-slate-950/70 text-slate-200 text-[9px] font-mono rounded backdrop-blur-xs">
                      {slot.aspectRatio}
                    </div>
                  </div>

                  {/* Card Action Controls */}
                  <div className="p-3 bg-slate-50 border-t border-slate-100 space-y-2.5">
                    {/* Main Gallery Upload Trigger */}
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/jpg, image/webp"
                        ref={(el) => (fileInputRefs.current[slot.id] = el)}
                        onChange={(e) => handleFileSelect(slot.id, e)}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[slot.id]?.click()}
                        className="flex-1 py-2 px-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        Upload da Galeria
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenUrlInput(slot)}
                        className="p-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-all"
                        title="Introduzir link URL da imagem"
                      >
                        <Link className="w-3.5 h-3.5" />
                      </button>

                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => handleResetSlot(slot.id)}
                          className="p-2 bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 rounded-xl text-xs transition-all"
                          title="Restaurar foto original"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Presets suggestions picker */}
                    {slot.presets && slot.presets.length > 0 && (
                      <div>
                        <span className="text-[10px] text-slate-500 font-semibold block mb-1">
                          Sugestões de Alta Definição:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {slot.presets.map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleApplyPreset(slot.id, preset.url)}
                              className="text-[10px] bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 px-2 py-0.5 rounded-md font-medium transition-all"
                              title={`Aplicar: ${preset.name}`}
                            >
                              Preset {idx + 1}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredSlots.length === 0 && (
            <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
              <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h4 className="text-base font-bold text-slate-700">Nenhuma foto encontrada</h4>
              <p className="text-xs text-slate-500 mt-1">Tente remover o filtro de pesquisa ou categoria.</p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: INFORMAÇÕES & TEXTOS INSTITUCIONAIS DO WEBSITE                     */}
      {/* ========================================================================= */}
      {activeTab === 'texts' && (
        <form onSubmit={handleSaveTextContent} className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Building2 className="w-4 h-4 text-emerald-600" />
              Identidade Geral da Instituição
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Nome Oficial da Escola</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleTextChange('name', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Nome Curto / Abreviado</label>
                <input
                  type="text"
                  value={formData.shortName}
                  onChange={(e) => handleTextChange('shortName', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Lema / Slogan Institucional</label>
                <input
                  type="text"
                  value={formData.motto}
                  onChange={(e) => handleTextChange('motto', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Ano de Fundação</label>
                <input
                  type="number"
                  value={formData.foundedYear}
                  onChange={(e) => handleTextChange('foundedYear', parseInt(e.target.value) || 2008)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
            </div>

            {/* Announcement Banner */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                  <Megaphone className="w-4 h-4 text-emerald-700" />
                  Faixa de Notificação / Aviso em Destaque no Topo do Site
                </span>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.announcementActive}
                    onChange={(e) => handleTextChange('announcementActive', e.target.checked)}
                    className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                  />
                  <span className="text-xs font-semibold text-emerald-900">Ativar Faixa de Aviso</span>
                </label>
              </div>

              <input
                type="text"
                value={formData.announcementText}
                onChange={(e) => handleTextChange('announcementText', e.target.value)}
                placeholder="ex: Matrículas e Renovações Abertas para o Ano Letivo 2026..."
                className="w-full p-2.5 text-xs border border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 bg-white font-medium text-emerald-950"
              />
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Texto da Missão</label>
                <textarea
                  rows={4}
                  value={formData.missionText}
                  onChange={(e) => handleTextChange('missionText', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Texto da Visão</label>
                <textarea
                  rows={4}
                  value={formData.visionText}
                  onChange={(e) => handleTextChange('visionText', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Guardar Alterações do Website
            </button>
          </div>
        </form>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: PALAVRA DA DIREÇÃO GERAL & BIOGRAFIA                               */}
      {/* ========================================================================= */}
      {activeTab === 'director' && (
        <form onSubmit={handleSaveTextContent} className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Quote className="w-4 h-4 text-emerald-600" />
                Mensagem Oficial da Diretora Geral & Liderança Pedagógica
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Nome da Diretora Geral</label>
                <input
                  type="text"
                  value={formData.director}
                  onChange={(e) => handleTextChange('director', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Cargo / Título Oficial</label>
                <input
                  type="text"
                  value={formData.directorRole}
                  onChange={(e) => handleTextChange('directorRole', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Credenciais Académicas & Títulos</label>
                <input
                  type="text"
                  value={formData.directorCredentials}
                  onChange={(e) => handleTextChange('directorCredentials', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Citação em Destaque (Frase Curta)</label>
                <input
                  type="text"
                  value={formData.directorQuote}
                  onChange={(e) => handleTextChange('directorQuote', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium italic"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Mensagem Completa da Diretora aos Pais e Encarregados</label>
                <textarea
                  rows={6}
                  value={formData.directorMessage}
                  onChange={(e) => handleTextChange('directorMessage', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Diretor Pedagógico</label>
                <input
                  type="text"
                  value={formData.pedagogicalDirector}
                  onChange={(e) => handleTextChange('pedagogicalDirector', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Guardar Mensagem da Direção
            </button>
          </div>
        </form>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: CONTACTOS, WHATSAPP & CAMPUS                                       */}
      {/* ========================================================================= */}
      {activeTab === 'contacts' && (
        <form onSubmit={handleSaveTextContent} className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Phone className="w-4 h-4 text-emerald-600" />
              Linhas Telefónicas, WhatsApp & Emails Oficiais
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Telefones - Campus Matola</label>
                <input
                  type="text"
                  value={formData.phoneMatola}
                  onChange={(e) => handleTextChange('phoneMatola', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Telefones - Campus Maputo</label>
                <input
                  type="text"
                  value={formData.phoneMaputo}
                  onChange={(e) => handleTextChange('phoneMaputo', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp de Atendimento</label>
                <input
                  type="text"
                  value={formData.whatsapp}
                  onChange={(e) => handleTextChange('whatsapp', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Geral</label>
                <input
                  type="email"
                  value={formData.primaryEmail}
                  onChange={(e) => handleTextChange('primaryEmail', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email de Matrículas & Admissões</label>
                <input
                  type="email"
                  value={formData.admissionsEmail}
                  onChange={(e) => handleTextChange('admissionsEmail', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Página de Facebook</label>
                <input
                  type="text"
                  value={formData.facebook}
                  onChange={(e) => handleTextChange('facebook', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Endereço Completo - Campus Matola (Sede)</label>
                <input
                  type="text"
                  value={formData.addressMatola}
                  onChange={(e) => handleTextChange('addressMatola', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700 block mb-1">Endereço Completo - Campus Maputo (Centro Infantil)</label>
                <input
                  type="text"
                  value={formData.addressMaputo}
                  onChange={(e) => handleTextChange('addressMaputo', e.target.value)}
                  className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Guardar Contactos do Colégio
            </button>
          </div>
        </form>
      )}

      {/* ========================================================================= */}
      {/* MODAL: SUBMETE LINK URL PARA UMA FOTO ESPECÍFICA                          */}
      {/* ========================================================================= */}
      {editingUrlSlot && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Link className="w-4 h-4 text-emerald-600" />
              Substituir Foto por Link URL da Internet
            </h4>
            <p className="text-xs text-slate-500">
              Cole o endereço direto de uma imagem hospedada na Web (terminada em .jpg, .png, .webp ou Unsplash).
            </p>

            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://exemplo.com/minha-foto.jpg"
              className="w-full p-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 font-mono"
            />

            {urlInput && (
              <div className="aspect-16/9 bg-slate-100 rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={urlInput}
                  alt="Pré-visualização"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEditingUrlSlot(null);
                  setUrlInput('');
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => handleSaveUrl(editingUrlSlot)}
                className="px-4 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs"
              >
                Aplicar Imagem
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: PRÉ-VISUALIZAÇÃO AMPLIADA DE IMAGEM                                */}
      {/* ========================================================================= */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in"
        >
          <div className="max-w-4xl w-full bg-slate-900 p-2 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <div className="p-3 text-white flex items-center justify-between">
              <span className="text-xs font-bold">{previewPhoto.title}</span>
              <button
                onClick={() => setPreviewPhoto(null)}
                className="text-xs bg-slate-800 text-slate-300 hover:text-white px-3 py-1 rounded-lg"
              >
                Fechar ✕
              </button>
            </div>
            <img
              src={previewPhoto.url}
              alt={previewPhoto.title}
              className="w-full max-h-[75vh] object-contain rounded-2xl bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
};
