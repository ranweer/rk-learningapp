import { Directive, ElementRef, Input, OnInit, Renderer2, HostListener } from '@angular/core';

// ============================================
// LEARNING: Custom Attribute Directive
// ============================================
// Attribute directives change the appearance or behavior of an element
// Usage: <div appHighlight [highlightColor]="'yellow'">Content</div>

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  
  // ============================================
  // LEARNING: @Input in Directive
  // ============================================
  // Allows customization of directive behavior
  @Input() highlightColor: string = '#ffeb3b';
  @Input() hoverColor: string = '#ffc107';
  
  private originalColor: string = '';

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    // Store original background color
    this.originalColor = this.el.nativeElement.style.backgroundColor || '';
    
    console.log('🎨 Highlight directive initialized on element:', this.el.nativeElement.tagName);
  }

  // ============================================
  // LEARNING: @HostListener for Events
  // ============================================
  // Listen to events on the host element
  
  @HostListener('mouseenter') onMouseEnter() {
    this.highlight(this.hoverColor);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight(this.originalColor || this.highlightColor);
  }

  @HostListener('click') onClick() {
    console.log('🖱️ Highlighted element clicked!');
    // Add a temporary flash effect
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1.02)');
    setTimeout(() => {
      this.renderer.setStyle(this.el.nativeElement, 'transform', 'scale(1)');
    }, 200);
  }

  private highlight(color: string): void {
    this.renderer.setStyle(
      this.el.nativeElement,
      'backgroundColor',
      color
    );
    this.renderer.setStyle(
      this.el.nativeElement,
      'transition',
      'all 0.3s ease'
    );
  }
}
