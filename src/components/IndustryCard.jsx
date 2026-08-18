import React from 'react';

function IndustryCard({ icon: Icon, title, description, useCases }) {
  return (
    <div className="group bg-muted rounded-xl p-6 hover:bg-card hover:border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>

      {useCases && useCases.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border/40">
          <p className="text-sm font-medium mb-2">Use cases:</p>
          <ul className="space-y-1">
            {useCases.map((useCase, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="text-primary mt-0.5">•</span>
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default IndustryCard;