'use client';

import React, { useState } from 'react';
import {
  Search,
  Building2,
  User,
  Layers,
  HardHat,
  CalendarClock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  KeyRound,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { Locale, PageRoute } from '../../types/index.ts';

const SHEETDB_BASE_URL = 'https://sheetdb.io/api/v1/xyzqcqpojnf6r';

interface TrackingRecord {
  tracking_code?: string;
  'tracking code'?: string;
  client?: string;
  project?: string;
  unit?: string;
  phase?: string;
  eta?: string;
  status?: string;
}

interface TrackingPageProps {
  locale?: Locale;
  onNavigate?: (page: PageRoute) => void;
}

type StageKey = 'planning' | 'construction' | 'delivered';

interface ProgressVisualConfig {
  stage: StageKey;
  percentage: number;
  barClass: string;
  badgeClass: string;
  dotClass: string;
  displayStatus: string;
}

const TRACKING_COPY: Record<
  Locale,
  {
    kicker: string;
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    submitButton: string;
    loadingButton: string;
    notFoundError: string;
    networkError: string;
    emptyInputError: string;
    dossierHeader: string;
    trackingCodeLabel: string;
    clientLabel: string;
    projectLabel: string;
    unitLabel: string;
    phaseLabel: string;
    etaLabel: string;
    timelineTitle: string;
    stages: {
      planning: { label: string; pct: string };
      construction: { label: string; pct: string };
      delivered: { label: string; pct: string };
    };
    escrowFooter: string;
    advisorCta: string;
  }
> = {
  ca: {
    kicker: 'Portal Privat de Propietaris · Dubai · Tòquio · Miami',
    title: 'Segueix el progrés del teu Penthouse',
    subtitle:
      'Benvingut a l’espai exclusiu de seguiment d’obra de Royal Skyline. Introdueix el teu codi confidencial per consultar en temps real l’estat estructural, els acabats i la data prevista de lliurament.',
    inputLabel: 'Codi de seguiment confidencial',
    inputPlaceholder: 'Ex. RSK-DUB-001',
    submitButton: 'Consultar estat',
    loadingButton: 'Consultant expedient...',
    notFoundError:
      "Codi de projecte no trobat. Verifica'l amb el teu assessor de Royal Skyline",
    networkError:
      'No s’ha pogut connectar amb el registre central en aquest moment. Torna-ho a intentar d’aquí a uns instants.',
    emptyInputError: 'Introdueix un codi de seguiment vàlid per fer la consulta.',
    dossierHeader: 'Expedient Tècnic d’Obra Certificat',
    trackingCodeLabel: 'Codi d’Expedient',
    clientLabel: 'Client Titular',
    projectLabel: 'Projecte / Gratacel',
    unitLabel: 'Unitat / Planta',
    phaseLabel: 'Fase actual d’obra',
    etaLabel: 'Data prevista d’entrega',
    timelineTitle: 'Línia Temporal d’Execució Arquitectònica',
    stages: {
      planning: { label: 'En planificació', pct: '15%' },
      construction: { label: 'En construcció', pct: '50%' },
      delivered: { label: 'Claus entregades', pct: '95%' },
    },
    escrowFooter:
      'Dades verificades per la Direcció Facultativa d’Enginyeria i el departament fiduciari de Royal Skyline Global.',
    advisorCta: 'Contactar amb el teu assessor',
  },
  es: {
    kicker: 'Portal Privado de Propietarios · Dubái · Tokio · Miami',
    title: 'Sigue el progreso de tu Penthouse',
    subtitle:
      'Bienvenido al espacio exclusivo de seguimiento de obra de Royal Skyline. Introduzca su código confidencial para consultar en tiempo real el avance estructural y la fecha estimada de entrega.',
    inputLabel: 'Código de seguimiento confidencial',
    inputPlaceholder: 'Ej. RSK-DUB-001',
    submitButton: 'Consultar estado',
    loadingButton: 'Consultando expediente...',
    notFoundError:
      'Código de proyecto no encontrado. Verifícalo con tu asesor de Royal Skyline',
    networkError:
      'No se ha podido conectar con el registro central en este momento. Inténtelo de nuevo en unos instantes.',
    emptyInputError: 'Introduzca un código de seguimiento válido para realizar la consulta.',
    dossierHeader: 'Expediente Técnico de Obra Certificado',
    trackingCodeLabel: 'Código de Expediente',
    clientLabel: 'Cliente Titular',
    projectLabel: 'Proyecto / Rascacielos',
    unitLabel: 'Unidad / Planta',
    phaseLabel: 'Fase actual de obra',
    etaLabel: 'Fecha prevista de entrega',
    timelineTitle: 'Línea Temporal de Ejecución Arquitectónica',
    stages: {
      planning: { label: 'En planificación', pct: '15%' },
      construction: { label: 'En construcción', pct: '50%' },
      delivered: { label: 'Llaves entregadas', pct: '95%' },
    },
    escrowFooter:
      'Datos verificados por la Dirección Facultativa de Ingeniería y el departamento fiduciario de Royal Skyline Global.',
    advisorCta: 'Contactar con su asesor',
  },
  en: {
    kicker: 'Private Owners Portal · Dubai · Tokyo · Miami',
    title: 'Track the Progress of Your Penthouse',
    subtitle:
      'Welcome to Royal Skyline’s private construction telemetry portal. Enter your confidential project code to review real-time structural milestones, bespoke finishes, and estimated handover.',
    inputLabel: 'Confidential tracking code',
    inputPlaceholder: 'e.g. RSK-DUB-001',
    submitButton: 'Check Status',
    loadingButton: 'Querying registry...',
    notFoundError:
      'Project code not found. Please verify it with your Royal Skyline advisor',
    networkError:
      'Unable to reach the central construction registry right now. Please try again shortly.',
    emptyInputError: 'Please enter a valid tracking code.',
    dossierHeader: 'Certified Construction Engineering Record',
    trackingCodeLabel: 'Tracking Code',
    clientLabel: 'Client',
    projectLabel: 'Project / Skyscraper',
    unitLabel: 'Unit / Floor',
    phaseLabel: 'Current Construction Phase',
    etaLabel: 'Estimated Delivery (ETA)',
    timelineTitle: 'Architectural Execution Timeline',
    stages: {
      planning: { label: 'In Planning', pct: '15%' },
      construction: { label: 'Under Construction', pct: '50%' },
      delivered: { label: 'Keys Handed Over', pct: '95%' },
    },
    escrowFooter:
      'Progress certified by Royal Skyline Global Lead Structural Engineering and Fiduciary Advisory.',
    advisorCta: 'Contact your advisor',
  },
  ar: {
    kicker: 'بوابة الملاك الخاصة · دبي · طوكيو · ميامي',
    title: 'تابع تقدم بناء البنتهاوس الخاص بك',
    subtitle:
      'مرحباً بكم في بوابة متابعة البناء الحصرية لعملاء رويال سكاي لاين. أدخل رمز التتبع الخاص بك للاطلاع الفوري على مراحل التنفيذ وموعد التسليم المتوقع.',
    inputLabel: 'رمز التتبع السري',
    inputPlaceholder: 'مثال: RSK-DUB-001',
    submitButton: 'التحقق من الحالة',
    loadingButton: 'جارٍ التحقق...',
    notFoundError:
      'رمز المشروع غير موجود. يرجى التحقق منه مع مستشارك في رويال سكاي لاين',
    networkError:
      'تعذر الاتصال بالسجل المركزي حالياً. يرجى المحاولة مرة أخرى بعد قليل.',
    emptyInputError: 'يرجى إدخال رمز تتبع صالح.',
    dossierHeader: 'سجل التقدم الهندسي المعتمد',
    trackingCodeLabel: 'رمز الملف',
    clientLabel: 'العميل',
    projectLabel: 'المشروع / البرج',
    unitLabel: 'الوحدة / الطابق',
    phaseLabel: 'مرحلة البناء الحالية',
    etaLabel: 'موعد التسليم المتوقع',
    timelineTitle: 'الجدول الزمني للتنفيذ المعماري',
    stages: {
      planning: { label: 'قيد التخطيط', pct: '15%' },
      construction: { label: 'قيد الإنشاء', pct: '50%' },
      delivered: { label: 'تم تسليم المفاتيح', pct: '95%' },
    },
    escrowFooter:
      'بيانات موثقة من قبل الإدارة الهندسية والقسم الائتماني في رويال سكاي لاين العالمية.',
    advisorCta: 'التواصل مع مستشارك',
  },
  ja: {
    kicker: 'オーナー専用ポータル · ドバイ · 東京 · マイアミ',
    title: 'ペントハウスの建設進捗を確認',
    subtitle:
      'Royal Skylineオーナー様専用の建設進捗ポータルへようこそ。専属のトラッキングコードを入力し、構造工程と引渡し予定日をリアルタイムでご確認いただけます。',
    inputLabel: '専属トラッキングコード',
    inputPlaceholder: '例: RSK-DUB-001',
    submitButton: '状況を確認',
    loadingButton: '照会中...',
    notFoundError:
      'プロジェクトコードが見つかりません。Royal Skylineの担当アドバイザーにご確認ください',
    networkError:
      '現在レジストリに接続できません。しばらくしてからもう一度お試しください。',
    emptyInputError: '有効なトラッキングコードを入力してください。',
    dossierHeader: '認証済み建設進捗記録',
    trackingCodeLabel: '案件コード',
    clientLabel: 'ご契約者様',
    projectLabel: 'プロジェクト / タワー',
    unitLabel: 'ユニット / 階層',
    phaseLabel: '現在の建設フェーズ',
    etaLabel: '引渡し予定日',
    timelineTitle: '建築工程タイムライン',
    stages: {
      planning: { label: '計画中', pct: '15%' },
      construction: { label: '建設中', pct: '50%' },
      delivered: { label: '鍵の引渡し完了', pct: '95%' },
    },
    escrowFooter:
      'Royal Skyline Global 統括構造エンジニアリングおよび信託管理部門により認証されたデータです。',
    advisorCta: '担当アドバイザーへ連絡',
  },
  fr: {
    kicker: 'Portail Privé Propriétaires · Dubaï · Tokyo · Miami',
    title: 'Suivez l’avancement de votre Penthouse',
    subtitle:
      'Bienvenue sur l’espace exclusif de suivi de chantier Royal Skyline. Saisissez votre code confidentiel pour consulter en temps réel l’avancement structurel et la livraison prévue.',
    inputLabel: 'Code de suivi confidentiel',
    inputPlaceholder: 'Ex. RSK-DUB-001',
    submitButton: 'Consulter le statut',
    loadingButton: 'Consultation en cours...',
    notFoundError:
      'Code de projet introuvable. Veuillez le vérifier auprès de votre conseiller Royal Skyline',
    networkError:
      'Impossible de joindre le registre central pour le moment. Veuillez réessayer.',
    emptyInputError: 'Veuillez saisir un code de suivi valide.',
    dossierHeader: 'Dossier Technique de Chantier Certifié',
    trackingCodeLabel: 'Code Dossier',
    clientLabel: 'Client Titulaire',
    projectLabel: 'Projet / Gratte-ciel',
    unitLabel: 'Unité / Étage',
    phaseLabel: 'Phase actuelle des travaux',
    etaLabel: 'Date de livraison prévue',
    timelineTitle: 'Chronologie d’Exécution Architecturale',
    stages: {
      planning: { label: 'En planification', pct: '15%' },
      construction: { label: 'En construction', pct: '50%' },
      delivered: { label: 'Clés remises', pct: '95%' },
    },
    escrowFooter:
      'Données certifiées par la Direction Technique d’Ingénierie et le département fiduciaire de Royal Skyline Global.',
    advisorCta: 'Contacter votre conseiller',
  },
};

function normalizeText(value: string | undefined): string {
  return (value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function resolveProgressVisual(
  statusRaw: string | undefined,
  copy: (typeof TRACKING_COPY)[Locale]
): ProgressVisualConfig {
  const normalized = normalizeText(statusRaw);

  if (
    normalized.includes('claus entregades') ||
    normalized.includes('entregad') ||
    normalized.includes('handed over') ||
    normalized.includes('keys handed') ||
    normalized.includes('delivered') ||
    normalized.includes('remises')
  ) {
    return {
      stage: 'delivered',
      percentage: 95,
      barClass: 'bg-gradient-to-r from-emerald-600 to-emerald-500',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      dotClass: 'bg-emerald-600',
      displayStatus: copy.stages.delivered.label,
    };
  }

  if (
    normalized.includes('en construccio') ||
    normalized.includes('construccio') ||
    normalized.includes('construction')
  ) {
    return {
      stage: 'construction',
      percentage: 50,
      barClass: 'bg-[#111111]',
      badgeClass: 'bg-white text-[#111111] border-white',
      dotClass: 'bg-[#111111]',
      displayStatus: copy.stages.construction.label,
    };
  }

  const isPlanningStatus =
    !statusRaw?.trim() ||
    normalized.includes('planificac') ||
    normalized.includes('planning');

  return {
    stage: 'planning',
    percentage: 15,
    barClass: 'bg-neutral-700',
    badgeClass: 'bg-white text-[#111111] border-white',
    dotClass: 'bg-[#111111]',
    displayStatus: isPlanningStatus ? copy.stages.planning.label : statusRaw!.trim(),
  };
}

export default function TrackingPage({ locale = 'ca', onNavigate }: TrackingPageProps) {
  const [trackingCode, setTrackingCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingRecord | null>(null);

  const copy = TRACKING_COPY[locale] ?? TRACKING_COPY.ca;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedCode = trackingCode.trim();

    if (!cleanedCode) {
      setErrorMsg(copy.emptyInputError);
      setResult(null);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const encodedCode = encodeURIComponent(cleanedCode);
      const primaryEndpoint = `${SHEETDB_BASE_URL}/search?tracking_code=${encodedCode}`;
      let response = await fetch(primaryEndpoint, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });

      let data: unknown = await response.json().catch(() => null);

      // SheetDB uses exact spreadsheet header names; if column is named "tracking code" (with space), query that seamlessly
      const hasUndefinedColumnError =
        !response.ok ||
        (data &&
          typeof data === 'object' &&
          !Array.isArray(data) &&
          'error' in data);

      if (hasUndefinedColumnError) {
        const spaceColumnEndpoint = `${SHEETDB_BASE_URL}/search?tracking%20code=${encodedCode}`;
        response = await fetch(spaceColumnEndpoint, {
          method: 'GET',
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        data = await response.json();
      }

      if (Array.isArray(data) && data.length > 0) {
        setResult(data[0] as TrackingRecord);
      } else {
        setErrorMsg(copy.notFoundError);
      }
    } catch {
      setErrorMsg(copy.networkError);
    } finally {
      setLoading(false);
    }
  };

  const progress = result ? resolveProgressVisual(result.status, copy) : null;
  const activeStageIndex =
    progress?.stage === 'delivered' ? 2 : progress?.stage === 'construction' ? 1 : 0;

  return (
    <section className="pt-28 sm:pt-36 pb-24 bg-white flex-1">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Search Panel */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#111111] mb-3">
            <Compass className="w-3.5 h-3.5 text-[#111111] shrink-0" />
            <span>{copy.kicker}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] tracking-tight font-display [text-wrap:balance]">
            {copy.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed font-light max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-4 sm:p-6 shadow-sm max-w-2xl mx-auto mb-8">
          <form onSubmit={handleSearch} className="space-y-2.5">
            <label
              htmlFor="tracking-code-input"
              className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500"
            >
              {copy.inputLabel}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#111111] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="tracking-code-input"
                  type="text"
                  value={trackingCode}
                  onChange={(e) => setTrackingCode(e.target.value)}
                  placeholder={copy.inputPlaceholder}
                  autoComplete="off"
                  className="w-full ps-10 pe-4 py-3 bg-white border border-neutral-300 rounded-lg text-sm font-mono text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:border-[#111111] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-[#111111] hover:bg-neutral-800 disabled:opacity-65 text-white text-xs sm:text-sm font-semibold rounded-lg transition-all shadow-xs flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{copy.loadingButton}</span>
                  </>
                ) : (
                  <>
                    <span>{copy.submitButton}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Elegant Red Error State */}
        {errorMsg && (
          <div
            role="alert"
            className="max-w-2xl mx-auto mb-8 bg-red-50 border border-red-200 rounded-xl p-4 sm:p-5 flex items-start gap-3 text-red-900 shadow-xs animate-in fade-in duration-200"
          >
            <div className="w-8 h-8 rounded-lg bg-red-100 border border-red-200 flex items-center justify-center text-red-700 shrink-0">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="pt-0.5">
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-red-900">
                {errorMsg}
              </p>
            </div>
          </div>
        )}

        {/* Sophisticated Result Card */}
        {result && progress && (
          <article className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-md animate-in fade-in duration-300">
            {/* Dark Architectural Top Strip */}
            <div className="bg-[#0A0A0A] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#262626]">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block">
                  {copy.dossierHeader}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-white">
                  {result.project || 'Royal Skyline Penthouse'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
                <div className="px-3 py-1.5 rounded-lg bg-white/8 border border-white/15 text-xs font-mono text-white">
                  <span className="text-neutral-400 me-1.5">{copy.trackingCodeLabel}:</span>
                  <strong className="text-white">
                    {result.tracking_code || result['tracking code'] || trackingCode.trim()}
                  </strong>
                </div>
                <div
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${
                    progress.stage === 'delivered'
                      ? progress.badgeClass
                      : 'bg-white text-[#111111] border-white'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${progress.dotClass}`} />
                  <span>{progress.displayStatus}</span>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* 5 Structured Architectural Data Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Client */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-[#111111] shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 block">
                      {copy.clientLabel}
                    </span>
                    <p className="text-sm font-semibold text-[#111111] mt-0.5 break-words">
                      {result.client || '—'}
                    </p>
                  </div>
                </div>

                {/* Project / Skyscraper */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-[#111111] shrink-0">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 block">
                      {copy.projectLabel}
                    </span>
                    <p className="text-sm font-semibold text-[#111111] mt-0.5 break-words">
                      {result.project || '—'}
                    </p>
                  </div>
                </div>

                {/* Unit / Floor */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-[#111111] shrink-0">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 block">
                      {copy.unitLabel}
                    </span>
                    <p className="text-sm font-semibold font-mono text-[#111111] mt-0.5 break-words">
                      {result.unit || '—'}
                    </p>
                  </div>
                </div>

                {/* Current Phase */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-3 sm:col-span-2">
                  <div className="w-9 h-9 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-[#111111] shrink-0">
                    <HardHat className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 block">
                      {copy.phaseLabel}
                    </span>
                    <p className="text-sm font-semibold text-[#111111] mt-0.5 break-words">
                      {result.phase || '—'}
                    </p>
                  </div>
                </div>

                {/* Estimated Delivery ETA */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-[#111111] shrink-0">
                    <CalendarClock className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 block">
                      {copy.etaLabel}
                    </span>
                    <p className="text-sm font-bold font-mono tabular-nums text-[#111111] mt-0.5 break-words">
                      {result.eta || '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Visual 3-Stage Construction Progress Timeline */}
              <div className="p-5 sm:p-6 rounded-xl bg-neutral-50 border border-neutral-200 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                    {copy.timelineTitle}
                  </h3>
                  <span className="text-sm font-bold font-mono tabular-nums text-[#111111]">
                    {progress.percentage}%
                  </span>
                </div>

                {/* Progress Track & Dynamic Fill */}
                <div className="relative h-3 w-full bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${progress.barClass}`}
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>

                {/* 3 Milestone Nodes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {(
                    [
                      {
                        key: 'planning' as const,
                        label: copy.stages.planning.label,
                        pct: copy.stages.planning.pct,
                        icon: Compass,
                      },
                      {
                        key: 'construction' as const,
                        label: copy.stages.construction.label,
                        pct: copy.stages.construction.pct,
                        icon: HardHat,
                      },
                      {
                        key: 'delivered' as const,
                        label: copy.stages.delivered.label,
                        pct: copy.stages.delivered.pct,
                        icon: KeyRound,
                      },
                    ] as const
                  ).map((step, idx) => {
                    const isCompleted = idx < activeStageIndex;
                    const isCurrent = idx === activeStageIndex;
                    const isDeliveredTheme = progress.stage === 'delivered';
                    const StepIcon = step.icon;

                    return (
                      <div
                        key={step.key}
                        className={`p-3.5 rounded-lg border transition-colors flex items-center gap-3 ${
                          isCurrent
                            ? isDeliveredTheme
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                              : 'bg-white border-[#111111] text-[#111111]'
                            : isCompleted
                            ? 'bg-white border-neutral-300 text-[#111111]'
                            : 'bg-neutral-100 border-neutral-200 text-neutral-500'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                            isCurrent
                              ? isDeliveredTheme
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-[#111111] text-white border-[#111111]'
                              : isCompleted
                              ? isDeliveredTheme
                                ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
                                : 'bg-[#111111] text-white border-[#111111]'
                              : 'bg-white text-neutral-400 border-neutral-300'
                          }`}
                        >
                          {isCompleted || (isCurrent && isDeliveredTheme) ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <StepIcon className="w-4 h-4" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider block opacity-75">
                            {step.pct}
                          </span>
                          <span className="text-xs font-semibold block truncate">
                            {step.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer Verification Strip */}
              <div className="pt-2 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-500">
                <div className="flex items-start sm:items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#111111] shrink-0 mt-0.5 sm:mt-0" />
                  <span>{copy.escrowFooter}</span>
                </div>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('contacte')}
                    className="text-xs font-semibold text-[#111111] hover:text-neutral-600 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
                  >
                    {copy.advisorCta} →
                  </button>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
