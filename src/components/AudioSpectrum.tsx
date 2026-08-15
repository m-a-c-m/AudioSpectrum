"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { FiUpload, FiPlay, FiPause, FiRefreshCw, FiAlertTriangle, FiMic, FiSquare } from "react-icons/fi";
import { MdAudiotrack } from "react-icons/md";

interface Props { locale?: string; }

type Mode = "bars" | "wave";

export default function AudioSpectrum({ locale = "es" }: Props) {
  const isEs = locale === "es";

  const [file, setFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  const audioUrlRef = useRef("");
  const audioElRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mode, setMode] = useState<Mode>("bars");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [micActive, setMicActive] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | MediaStreamAudioSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      if (audioCtxRef.current) { try { audioCtxRef.current.close(); } catch { /* ignore */ } }
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    };
  }, []);

  const setAudioUrlSafe = (url: string) => {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = url;
    setAudioUrl(url);
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      rafRef.current = requestAnimationFrame(render);
      ctx.clearRect(0, 0, w, h);

      if (mode === "bars") {
        analyser.getByteFrequencyData(dataArray);
        const barWidth = (w / bufferLength) * 2.5;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * h;
          const hue = 260 - (i / bufferLength) * 100;
          ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
          ctx.fillRect(x, h - barHeight, barWidth, barHeight);
          x += barWidth + 1;
          if (x > w) break;
        }
      } else {
        analyser.getByteTimeDomainData(dataArray);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgb(167, 139, 250)";
        ctx.beginPath();
        const sliceWidth = w / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += sliceWidth;
        }
        ctx.lineTo(w, h / 2);
        ctx.stroke();
      }
    };
    render();
  }, [mode]);

  const stopVisualizing = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  const ensureAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
    if (audioCtxRef.current.state === "suspended") audioCtxRef.current.resume();
    return audioCtxRef.current;
  }, []);

  const loadFile = useCallback((f: File) => {
    setError(null);
    setAudioUrlSafe(URL.createObjectURL(f));
    setFile(f);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) loadFile(f);
    e.target.value = "";
  }, [loadFile]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) loadFile(f);
  }, [loadFile]);

  const handlePlay = useCallback(() => {
    const el = audioElRef.current;
    if (!el) return;
    const ctx = ensureAudioCtx();

    if (!analyserRef.current) {
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      const node = ctx.createMediaElementSource(el);
      node.connect(analyser);
      analyser.connect(ctx.destination);
      analyserRef.current = analyser;
      sourceNodeRef.current = node;
    }
    draw();
  }, [ensureAudioCtx, draw]);

  const startMic = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = ensureAudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      const node = ctx.createMediaStreamSource(stream);
      node.connect(analyser);
      analyserRef.current = analyser;
      sourceNodeRef.current = node;
      setMicActive(true);
      draw();
    } catch {
      setError(isEs ? "No se pudo acceder al micrófono. Comprueba los permisos del navegador." : "Couldn't access the microphone. Check your browser permissions.");
    }
  }, [ensureAudioCtx, draw, isEs]);

  const stopMic = useCallback(() => {
    if (streamRef.current) { streamRef.current.getTracks().forEach((t) => t.stop()); streamRef.current = null; }
    analyserRef.current = null;
    sourceNodeRef.current = null;
    setMicActive(false);
    stopVisualizing();
  }, [stopVisualizing]);

  const resetFile = useCallback(() => {
    setFile(null);
    setAudioUrlSafe("");
    setPlaying(false);
    analyserRef.current = null;
    sourceNodeRef.current = null;
    stopVisualizing();
  }, [stopVisualizing]);

  const togglePlay = useCallback(() => {
    const el = audioElRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      handlePlay();
      el.play();
      setPlaying(true);
    }
  }, [playing, handlePlay]);

  const btnToggle = (active: boolean) =>
    `rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
      active
        ? "border-primary/50 bg-primary/10 text-primary"
        : "border-border/30 bg-surface/60 text-text-muted hover:text-text"
    }`;

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-border/20 bg-black/40 p-2">
        <canvas ref={canvasRef} width={900} height={280} className="h-[280px] w-full rounded-lg" />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setMode("bars")} className={btnToggle(mode === "bars")}>
          {isEs ? "Barras de frecuencia" : "Frequency bars"}
        </button>
        <button onClick={() => setMode("wave")} className={btnToggle(mode === "wave")}>
          {isEs ? "Forma de onda" : "Waveform"}
        </button>
      </div>

      {!file && !micActive && (
        <div className="space-y-3">
          <div
            className="flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border/40 bg-surface/40 p-8 transition-colors hover:border-primary/50 hover:bg-primary/5"
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => document.getElementById("asp-file-input")?.click()}
          >
            <MdAudiotrack className="text-4xl text-primary/40" />
            <p className="text-sm font-medium text-text-muted">
              {isEs ? "Arrastra un audio o haz clic para seleccionar" : "Drag an audio file or click to select"}
            </p>
            <input id="asp-file-input" type="file" accept="audio/*" className="hidden" onChange={handleFileInput} />
          </div>
          <button
            onClick={startMic}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border/30 bg-surface/60 px-4 py-3 text-sm font-semibold text-text-muted transition-colors hover:border-border/60 hover:text-text"
          >
            <FiMic /> {isEs ? "Usar micrófono en directo" : "Use live microphone"}
          </button>
        </div>
      )}

      {file && (
        <div className="flex flex-col gap-4 rounded-xl border border-border/20 bg-surface/30 p-4">
          <audio
            ref={audioElRef}
            src={audioUrl}
            controls
            className="w-full"
            onPlay={() => { handlePlay(); setPlaying(true); }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="truncate font-semibold text-white">{file.name}</p>
            <div className="flex gap-2">
              <button onClick={togglePlay} className={btnToggle(playing)}>
                {playing ? <FiPause /> : <FiPlay />}
              </button>
              <button
                onClick={resetFile}
                className="inline-flex items-center gap-2 rounded-xl border border-border/30 bg-surface/60 px-4 py-2 text-sm text-text-muted transition-colors hover:border-border/60 hover:text-text"
              >
                <FiRefreshCw className="text-sm" />
                {isEs ? "Cambiar audio" : "Change audio"}
              </button>
            </div>
          </div>
        </div>
      )}

      {micActive && (
        <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/5 p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-primary"><FiMic /> {isEs ? "Micrófono en directo" : "Live microphone"}</p>
          <button
            onClick={stopMic}
            className="flex items-center gap-2 rounded-xl border border-border/30 bg-surface/60 px-4 py-2 text-sm text-text-muted transition-colors hover:border-border/60 hover:text-text"
          >
            <FiSquare /> {isEs ? "Detener" : "Stop"}
          </button>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <FiAlertTriangle className="shrink-0" />
          {error}
        </div>
      )}
      <p className="text-xs text-text-muted/50 flex items-center gap-1.5">
        <FiUpload className="shrink-0" />
        {isEs ? "Nada se sube a ningún servidor: el audio y el micrófono se procesan solo en tu navegador." : "Nothing is uploaded anywhere: audio and microphone are processed only in your browser."}
      </p>
    </div>
  );
}
