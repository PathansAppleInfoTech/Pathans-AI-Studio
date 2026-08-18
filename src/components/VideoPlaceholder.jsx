import React from 'react';
import { Play } from 'lucide-react';

function VideoPlaceholder({ title, description, video }) {
  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden border border-border/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">

      <div className="relative aspect-video bg-muted">

        {video ? (
          <video
            src={video}
            controls
            className="w-full h-full"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary mb-2">
                <Play className="h-8 w-8" />
              </div>
              <p className="text-sm text-muted-foreground">Video preview</p>
            </div>
          </div>
        )}

      </div>

      {(title || description) && (
        <div className="p-4">
          {title && <h4 className="font-semibold mb-1">{title}</h4>}
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default VideoPlaceholder;