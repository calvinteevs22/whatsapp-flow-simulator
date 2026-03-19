import { useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, MousePointerClick } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';

export default function PlaybackControls() {
  const { state, dispatch } = useFlow();
  const { playback } = state;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInteractive = playback.mode === 'interactive';

  useEffect(() => {
    if (playback.isPlaying && !isInteractive && playback.visibleCount < state.messages.length) {
      intervalRef.current = setInterval(() => {
        dispatch({ type: 'ADVANCE_PLAYBACK' });
      }, playback.speed);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playback.isPlaying, playback.visibleCount, playback.speed, state.messages.length, dispatch, isInteractive]);

  // Auto-stop when all messages shown
  useEffect(() => {
    if (playback.isPlaying && playback.visibleCount >= state.messages.length) {
      dispatch({ type: 'STOP_PLAYBACK' });
    }
  }, [playback.isPlaying, playback.visibleCount, state.messages.length, dispatch]);

  if (state.messages.length === 0) return null;

  return (
    <div className="flex items-center justify-center gap-2 py-2 px-3 bg-gray-100/80">
      <button
        onClick={() => dispatch({ type: playback.isPlaying ? 'STOP_PLAYBACK' : 'START_PLAYBACK' })}
        className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center hover:bg-primary-600 transition-colors"
        title={playback.isPlaying ? 'Pause' : 'Play'}
      >
        {playback.isPlaying ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
      </button>

      <button
        onClick={() => {
          if (isInteractive && playback.isPlaying) {
            dispatch({ type: 'STOP_PLAYBACK' });
          } else {
            dispatch({ type: 'START_INTERACTIVE' });
          }
        }}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
          isInteractive && playback.isPlaying
            ? 'bg-primary-500 text-white hover:bg-primary-600'
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        }`}
        title="Interactive mode"
      >
        <MousePointerClick size={14} />
      </button>

      <button
        onClick={() => dispatch({ type: 'STOP_PLAYBACK' })}
        className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-gray-300 transition-colors"
        title="Reset"
      >
        <RotateCcw size={12} />
      </button>

      {!isInteractive && (
        <div className="flex items-center gap-1 ml-2">
          {[1500, 1000, 600].map((speed, i) => (
            <button
              key={speed}
              onClick={() => dispatch({ type: 'SET_PLAYBACK_SPEED', speed })}
              className={`text-[10px] px-1.5 py-0.5 rounded font-medium transition-colors ${
                playback.speed === speed
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              {['1x', '1.5x', '2x'][i]}
            </button>
          ))}
        </div>
      )}

      <span className="text-[10px] text-gray-400 ml-2">
        {Math.min(playback.visibleCount, state.messages.length)}/{state.messages.length}
      </span>
    </div>
  );
}
