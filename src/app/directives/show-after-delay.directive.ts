import { Directive, Input, TemplateRef, ViewContainerRef, OnInit } from '@angular/core';

// ============================================
// LEARNING: Custom Structural Directive
// ============================================
// Structural directives change the DOM structure by adding/removing elements
// Usage: <div *appShowAfterDelay="2000">Content shown after 2 seconds</div>
// Note: The * is syntactic sugar that Angular transforms

@Directive({
  selector: '[appShowAfterDelay]',
  standalone: true
})
export class ShowAfterDelayDirective implements OnInit {
  
  // ============================================
  // LEARNING: @Input with directive name
  // ============================================
  // This allows us to write: *appShowAfterDelay="1000"
  // Instead of: *appShowAfterDelay [appShowAfterDelay]="1000"
  @Input() appShowAfterDelay: number = 0;

  constructor(
    // TemplateRef: Reference to the content inside the directive
    private templateRef: TemplateRef<any>,
    // ViewContainerRef: Container where we can insert/remove views
    private viewContainer: ViewContainerRef
  ) {
    console.log('⏱️ ShowAfterDelay directive constructed');
  }

  ngOnInit(): void {
    // ============================================
    // LEARNING: Structural Directive Logic
    // ============================================
    // Initially, don't show anything (clear the container)
    this.viewContainer.clear();
    
    console.log(`⏱️ Content will appear after ${this.appShowAfterDelay}ms`);
    
    // After the specified delay, insert the template
    setTimeout(() => {
      // createEmbeddedView adds the template content to the DOM
      this.viewContainer.createEmbeddedView(this.templateRef);
      console.log('✅ Content now visible!');
    }, this.appShowAfterDelay);
  }

  // ============================================
  // LEARNING: How Angular transforms structural directives
  // ============================================
  /*
    When you write:
    <div *appShowAfterDelay="1000">Hello</div>
    
    Angular transforms it to:
    <ng-template [appShowAfterDelay]="1000">
      <div>Hello</div>
    </ng-template>
    
    The directive then decides whether to render the content or not.
  */
}
