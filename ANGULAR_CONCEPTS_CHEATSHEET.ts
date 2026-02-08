// ============================================
// 🎓 ANGULAR CONCEPTS - QUICK REFERENCE
// ============================================

// ============================================
// 1. @INPUT - Parent to Child Data Flow
// ============================================

// CHILD COMPONENT
import { Component, Input } from '@angular/core';

@Component({ selector: 'app-child' })
export class ChildComponent {
  @Input() userName: string = '';
  @Input() userAge: number = 0;
}

// PARENT TEMPLATE
// <app-child [userName]="'John'" [userAge]="25"></app-child>


// ============================================
// 2. @OUTPUT - Child to Parent Events
// ============================================

// CHILD COMPONENT
import { Component, Output, EventEmitter } from '@angular/core';

@Component({ selector: 'app-child' })
export class ChildComponent {
  @Output() notify = new EventEmitter<string>();
  
  sendToParent() {
    this.notify.emit('Hello Parent!');
  }
}

// PARENT COMPONENT
onNotify(message: string) {
  console.log(message); // 'Hello Parent!'
}

// PARENT TEMPLATE
// <app-child (notify)="onNotify($event)"></app-child>


// ============================================
// 3. @VIEWCHILD - Access Child Component
// ============================================

import { Component, ViewChild, AfterViewInit } from '@angular/core';

@Component({ selector: 'app-parent' })
export class ParentComponent implements AfterViewInit {
  @ViewChild(ChildComponent) child!: ChildComponent;
  
  ngAfterViewInit() {
    // Now you can access child properties/methods
    console.log(this.child.userName);
    this.child.someMethod();
  }
}


// ============================================
// 4. ATTRIBUTE DIRECTIVE (Custom)
// ============================================

import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({ selector: '[appHighlight]' })
export class HighlightDirective {
  @Input() highlightColor: string = 'yellow';
  
  constructor(private el: ElementRef) {}
  
  @HostListener('mouseenter') onEnter() {
    this.el.nativeElement.style.backgroundColor = this.highlightColor;
  }
  
  @HostListener('mouseleave') onLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}

// USAGE: <p appHighlight [highlightColor]="'lime'">Hover me</p>


// ============================================
// 5. STRUCTURAL DIRECTIVE (Custom)
// ============================================

import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({ selector: '[appIf]' })
export class IfDirective {
  @Input() set appIf(condition: boolean) {
    if (condition) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
  
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}
}

// USAGE: <div *appIf="isVisible">Content</div>


// ============================================
// 6. CHANGE DETECTION STRATEGIES
// ============================================

import { ChangeDetectionStrategy } from '@angular/core';

// DEFAULT (Checks everything on every change)
@Component({
  changeDetection: ChangeDetectionStrategy.Default
})

// ONPUSH (Only checks when needed - OPTIMIZED)
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MyComponent {
  // OnPush checks when:
  // 1. @Input reference changes
  // 2. Events fire (click, etc.)
  // 3. Observables emit with async pipe
  // 4. Manual change detection
}


// ============================================
// 7. ONPUSH STRATEGY - Examples
// ============================================

// ✅ GOOD - Creates new reference
updateData() {
  this.data = { ...this.data, newProp: 'value' };
  this.items = [...this.items, newItem];
}

// ❌ BAD - Mutates existing reference (OnPush won't detect)
updateDataWrong() {
  this.data.newProp = 'value';
  this.items.push(newItem);
}


// ============================================
// 8. TRACKBY - Optimize *ngFor
// ============================================

// COMPONENT
interface Item {
  id: number;
  name: string;
}

trackById(index: number, item: Item): number {
  return item.id; // Return unique identifier
}

trackByIndex(index: number, item: any): number {
  return index; // Or use index if no unique id
}

// TEMPLATE
// <div *ngFor="let item of items; trackBy: trackById">
//   {{ item.name }}
// </div>

// Without trackBy: Angular recreates ALL elements on change
// With trackBy: Angular only updates changed items


// ============================================
// 9. ASYNC PIPE - Auto Subscribe
// ============================================

import { Observable } from 'rxjs';

// COMPONENT
users$: Observable<User[]> = this.userService.getUsers();

// TEMPLATE - Simple
// {{ users$ | async | json }}

// TEMPLATE - With ngFor
// <div *ngFor="let user of (users$ | async)">
//   {{ user.name }}
// </div>

// TEMPLATE - Store in variable
// <div *ngIf="users$ | async as users">
//   <div *ngFor="let user of users">{{ user.name }}</div>
// </div>

// Benefits:
// ✅ Auto subscribe
// ✅ Auto unsubscribe (no memory leaks)
// ✅ Works with OnPush
// ✅ Clean code


// ============================================
// 10. COMPLETE EXAMPLE - All Concepts Together
// ============================================

// PARENT COMPONENT
@Component({
  selector: 'app-parent',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- @Input & @Output -->
    <app-child 
      [data]="parentData"
      (notify)="onChildNotify($event)">
    </app-child>
    
    <!-- Async Pipe + TrackBy -->
    <div *ngFor="let item of (items$ | async); trackBy: trackById">
      <!-- Custom Directive -->
      <span appHighlight [highlightColor]="'yellow'">
        {{ item.name }}
      </span>
    </div>
    
    <!-- Structural Directive -->
    <div *appShowAfterDelay="2000">
      Delayed content
    </div>
  `
})
export class ParentComponent implements AfterViewInit {
  @ViewChild(ChildComponent) child!: ChildComponent;
  
  parentData = 'Hello Child';
  items$: Observable<Item[]> = this.service.getItems();
  
  ngAfterViewInit() {
    // Access child component
    this.child.someMethod();
  }
  
  onChildNotify(message: string) {
    console.log(message);
  }
  
  trackById(index: number, item: Item): number {
    return item.id;
  }
}

// CHILD COMPONENT
@Component({
  selector: 'app-child',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChildComponent {
  @Input() data: string = '';
  @Output() notify = new EventEmitter<string>();
  
  someMethod() {
    this.notify.emit('Event from child');
  }
}


// ============================================
// 11. COMMON PATTERNS
// ============================================

// Pattern: Smart vs Dumb Components
// SMART (Container) - Has logic, services, state
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SmartComponent {
  data$ = this.service.getData();
  
  onAction(item: Item) {
    this.service.updateItem(item);
  }
}

// DUMB (Presentational) - Only displays data
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DumbComponent {
  @Input() data: any;
  @Output() action = new EventEmitter<any>();
}


// ============================================
// 12. BEST PRACTICES
// ============================================

/*
✅ DO:
- Use OnPush for better performance
- Use trackBy with *ngFor
- Use async pipe for observables
- Keep components small and focused
- Use immutable data patterns with OnPush
- Unsubscribe from observables (or use async pipe)

❌ DON'T:
- Mutate objects/arrays with OnPush
- Forget to implement ngAfterViewInit for @ViewChild
- Use manual subscriptions when async pipe works
- Skip trackBy on large lists
- Call functions in templates (use pipes instead)
- Ignore change detection strategy
*/


// ============================================
// 13. LIFECYCLE HOOKS ORDER
// ============================================

/*
1. ngOnChanges     - When @Input changes
2. ngOnInit        - Component initialization (use for setup)
3. ngDoCheck       - Every change detection run
4. ngAfterContentInit - After content projection
5. ngAfterContentChecked - After content checked
6. ngAfterViewInit - After view initialized (@ViewChild available here!)
7. ngAfterViewChecked - After view checked
8. ngOnDestroy     - Before component destroyed (cleanup here!)
*/


// ============================================
// 14. COMMON USE CASES
// ============================================

// Use Case: Pass function to child
@Input() onSave!: (data: any) => void;

// Use Case: Two-way binding
@Input() value: string = '';
@Output() valueChange = new EventEmitter<string>();

// Parent: <app-child [(value)]="myValue"></app-child>

// Use Case: Multiple ViewChildren
@ViewChildren(ChildComponent) children!: QueryList<ChildComponent>;

// Use Case: ViewChild with selector
@ViewChild('myButton') button!: ElementRef;
// Template: <button #myButton>Click</button>


// ============================================
// END OF QUICK REFERENCE
// ============================================
