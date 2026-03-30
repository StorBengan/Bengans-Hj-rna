import React, { useEffect, useRef, useState } from 'react';
import { BRAIN_REGIONS, BrainRegion } from './constants';
import { Activity } from 'lucide-react';

interface BrainViewerProps {
  onRegionSelect: (region: BrainRegion | null) => void;
}

declare global {
  interface Window {
    Sketchfab: any;
  }
}

const MODEL_ID = '24ec03412dd8432bb0d3e750a72608e0';

export default function BrainViewer({ onRegionSelect }: BrainViewerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [api, setApi] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initSketchfab = () => {
      if (!iframeRef.current || !window.Sketchfab) {
        // If script not loaded yet, wait a bit
        setTimeout(initSketchfab, 100);
        return;
      }

      const client = new window.Sketchfab(iframeRef.current);

      client.init(MODEL_ID, {
        success: (apiInstance: any) => {
          apiInstance.start();
          apiInstance.addEventListener('viewerready', () => {
            setApi(apiInstance);
            setIsLoading(false);
            
            // Set initial camera or other settings if needed
          });

          apiInstance.addEventListener('click', (info: any) => {
            if (info.instanceID) {
              apiInstance.pick(info.canvasX, info.canvasY, (err: any, result: any) => {
                if (err || !result) {
                  onRegionSelect(null);
                  return;
                }

                const nodeName = result.nodeName || '';
                console.log('Clicked node:', nodeName);

                // Try to find a matching region in our constants
                const regionKey = Object.keys(BRAIN_REGIONS).find(key => 
                  nodeName.toLowerCase().includes(key.toLowerCase())
                );

                if (regionKey) {
                  onRegionSelect(BRAIN_REGIONS[regionKey]);
                  
                  // Optional: Highlight the clicked part
                  // apiInstance.setMaterial({ ... }) 
                } else {
                  // If we click something else, we might want to keep selection or clear it
                  // For now, clear it if it's not a recognized part
                  onRegionSelect(null);
                }
              });
            } else {
              onRegionSelect(null);
            }
          });
        },
        error: () => {
          console.error('Sketchfab API error');
          setIsLoading(false);
        },
        autostart: 1,
        preload: 1,
        ui_controls: 0,
        ui_infos: 0,
        ui_watermark: 0,
        transparent: 1,
        cardboard: 0,
      });
    };

    initSketchfab();
  }, [onRegionSelect]);

  const resetCamera = () => {
    if (api) {
      api.recenterCamera();
    }
  };

  return (
    <div className="w-full h-full relative">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-950 z-10">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-neutral-800 border-t-neutral-100 rounded-full animate-spin mb-4" />
            <p className="text-neutral-400 font-mono text-[10px] uppercase tracking-[0.3em]">Initializing Neural Interface</p>
          </div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        id="sketchfab-iframe"
        className="w-full h-full border-0"
        title="Brain 3D Model"
        allow="autoplay; fullscreen; xr-spatial-tracking"
      />
      
      {!isLoading && (
        <div className="absolute top-24 left-8 z-10 flex flex-col gap-2">
          <button 
            onClick={resetCamera}
            className="p-3 bg-neutral-900/50 backdrop-blur-md border border-neutral-800 rounded-full hover:bg-neutral-800 transition-colors group"
            title="Reset Camera"
          >
            <Activity className="w-4 h-4 text-neutral-400 group-hover:text-neutral-100" />
          </button>
        </div>
      )}
    </div>
  );
}
