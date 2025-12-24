# Jasmine Unit Testing Guide for Angular

A comprehensive guide to setting up and writing Jasmine unit tests in Angular.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Running Tests](#running-tests)
4. [Test File Structure](#test-file-structure)
5. [Jasmine Matchers Reference](#jasmine-matchers-reference)
6. [Testing Patterns](#testing-patterns)
7. [Examples](#examples)

---

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Angular CLI

```bash
# Check versions
node --version
npm --version
ng version
```

---

## Project Setup

### 1. Install Dependencies

```bash
# Install all dependencies
npm install
```

### 2. Key Testing Packages

These are already included in `package.json`:

| Package | Purpose |
|---------|---------|
| `jasmine-core` | Jasmine testing framework |
| `karma` | Test runner |
| `karma-jasmine` | Karma adapter for Jasmine |
| `karma-chrome-launcher` | Run tests in Chrome |
| `karma-coverage` | Code coverage reports |
| `@types/jasmine` | TypeScript definitions |

---

## Running Tests

### Basic Commands

```bash
# Run tests in watch mode (development)
npm test

# Run tests once (CI/CD)
npm test -- --no-watch

# Run tests in headless browser
npm test -- --no-watch --browsers=ChromeHeadless

# Run tests with code coverage
npm test -- --no-watch --code-coverage

# Run specific test file
npm test -- --include=src/app/vehicle/vehicle.component.spec.ts
```

### Using Angular CLI Directly

```bash
# Run all tests
ng test

# Run tests once
ng test --no-watch

# Run with coverage
ng test --code-coverage

# Run in headless mode
ng test --browsers=ChromeHeadless
```

---

## Test File Structure

### Basic Test Structure

```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyComponent } from './my.component';

describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  // Runs before EACH test
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MyComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // Runs after EACH test
  afterEach(() => {
    // Cleanup code
  });

  // Individual test
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### File Naming Convention

```
component-name.component.spec.ts   # Component tests
service-name.service.spec.ts       # Service tests
pipe-name.pipe.spec.ts             # Pipe tests
directive-name.directive.spec.ts   # Directive tests
```

---

## Jasmine Matchers Reference

### Basic Matchers

| Matcher | Description | Example |
|---------|-------------|---------|
| `toBe()` | Strict equality (===) | `expect(5).toBe(5)` |
| `toEqual()` | Deep equality | `expect({a:1}).toEqual({a:1})` |
| `toBeTruthy()` | Truthy value | `expect(component).toBeTruthy()` |
| `toBeFalsy()` | Falsy value | `expect(null).toBeFalsy()` |
| `toBeTrue()` | Exactly true | `expect(true).toBeTrue()` |
| `toBeFalse()` | Exactly false | `expect(false).toBeFalse()` |
| `toBeNull()` | Is null | `expect(null).toBeNull()` |
| `toBeUndefined()` | Is undefined | `expect(undefined).toBeUndefined()` |
| `toBeDefined()` | Is defined | `expect(value).toBeDefined()` |

### Number Matchers

| Matcher | Description | Example |
|---------|-------------|---------|
| `toBeGreaterThan()` | Greater than | `expect(10).toBeGreaterThan(5)` |
| `toBeLessThan()` | Less than | `expect(5).toBeLessThan(10)` |
| `toBeGreaterThanOrEqual()` | >= | `expect(10).toBeGreaterThanOrEqual(10)` |
| `toBeLessThanOrEqual()` | <= | `expect(5).toBeLessThanOrEqual(5)` |
| `toBeCloseTo()` | Floating point | `expect(0.3).toBeCloseTo(0.1+0.2, 1)` |
| `toBeNaN()` | Is NaN | `expect(NaN).toBeNaN()` |

### String & Array Matchers

| Matcher | Description | Example |
|---------|-------------|---------|
| `toContain()` | Contains item/substring | `expect('hello').toContain('ell')` |
| `toMatch()` | Regex match | `expect('test@email.com').toMatch(/@/)` |

### Negation

```typescript
// Use .not to negate any matcher
expect(5).not.toBe(10);
expect('hello').not.toContain('xyz');
```

---

## Testing Patterns

### 1. Initial Value Check

```typescript
it('should have default values', () => {
  expect(component.items).toEqual([]);
  expect(component.loading).toBeFalse();
  expect(component.count).toBe(0);
});
```

### 2. Function Return Value Check

```typescript
it('should return correct value', () => {
  const result = component.add(2, 3);
  expect(result).toBe(5);
});
```

### 3. API Call Check

```typescript
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { fakeAsync, tick } from '@angular/core/testing';

// In beforeEach
let httpMock: HttpTestingController;

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [HttpClientTestingModule],
    declarations: [MyComponent]
  });
  httpMock = TestBed.inject(HttpTestingController);
});

afterEach(() => {
  httpMock.verify(); // Verify no pending requests
});

it('should fetch data from API', fakeAsync(() => {
  const mockData = [{ id: 1, name: 'Test' }];

  component.fetchData();

  const req = httpMock.expectOne('https://api.example.com/data');
  expect(req.request.method).toBe('GET');
  req.flush(mockData);
  tick();

  expect(component.data).toEqual(mockData);
}));
```

### 4. Event Check

```typescript
import { By } from '@angular/platform-browser';

it('should call method on button click', () => {
  spyOn(component, 'onSubmit');

  const button = fixture.debugElement.query(By.css('button'));
  button.triggerEventHandler('click', null);

  expect(component.onSubmit).toHaveBeenCalled();
});
```

### 5. Spy (Mocking) Patterns

```typescript
// Check if method was called
spyOn(component, 'save');
component.save();
expect(component.save).toHaveBeenCalled();

// Check arguments
spyOn(component, 'greet');
component.greet('John');
expect(component.greet).toHaveBeenCalledWith('John');

// Check call count
spyOn(component, 'log');
component.log('a');
component.log('b');
expect(component.log).toHaveBeenCalledTimes(2);

// Return fake value
spyOn(component, 'getData').and.returnValue('fake');
expect(component.getData()).toBe('fake');

// Call through to real implementation
spyOn(component, 'calculate').and.callThrough();
```

### 6. DOM Testing

```typescript
import { By } from '@angular/platform-browser';

// Check if element exists
const button = fixture.debugElement.query(By.css('button'));
expect(button).toBeTruthy();

// Check element text
expect(button.nativeElement.textContent).toContain('Submit');

// Check multiple elements
const items = fixture.debugElement.queryAll(By.css('li'));
expect(items.length).toBe(3);

// Update DOM after changes
component.title = 'New Title';
fixture.detectChanges();
expect(fixture.nativeElement.querySelector('h1').textContent).toBe('New Title');
```

### 7. Async Testing

```typescript
// Using fakeAsync + tick
it('should handle async', fakeAsync(() => {
  let result = '';
  component.fetchData().then(data => result = data);
  tick(1000); // Simulate 1 second
  expect(result).toBe('loaded');
}));

// Using async/await
it('should handle promise', async () => {
  const result = await component.fetchData();
  expect(result).toBe('loaded');
});

// Using done callback
it('should handle async', (done) => {
  component.fetchData().then(result => {
    expect(result).toBe('loaded');
    done();
  });
});
```

---

## Examples

### Example 1: Testing a Simple Component

```typescript
// counter.component.ts
@Component({
  selector: 'app-counter',
  template: `
    <p>Count: {{ count }}</p>
    <button (click)="increment()">+</button>
  `
})
export class CounterComponent {
  count = 0;
  increment() { this.count++; }
}

// counter.component.spec.ts
describe('CounterComponent', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CounterComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
  });

  it('should start with count 0', () => {
    expect(component.count).toBe(0);
  });

  it('should increment count', () => {
    component.increment();
    expect(component.count).toBe(1);
  });

  it('should update display on click', () => {
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('click', null);
    fixture.detectChanges();

    const p = fixture.nativeElement.querySelector('p');
    expect(p.textContent).toContain('1');
  });
});
```

### Example 2: Testing a Service with HTTP

```typescript
// user.service.ts
@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get('/api/users');
  }
}

// user.service.spec.ts
describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch users', () => {
    const mockUsers = [{ id: 1, name: 'John' }];

    service.getUsers().subscribe(users => {
      expect(users).toEqual(mockUsers);
    });

    const req = httpMock.expectOne('/api/users');
    req.flush(mockUsers);
  });
});
```

---

## Project Test Files

| File | Description | Tests |
|------|-------------|-------|
| `src/app/learning/learning.component.spec.ts` | Beginner-friendly tests covering all matchers | 54 |
| `src/app/vehicle/vehicle.component.spec.ts` | Real-world component tests with API calls | 15 |
| `src/app/app.component.spec.ts` | Basic app component tests | 3 |
| **Total** | | **72** |

---

## Quick Reference Card

```typescript
// Setup
describe('TestSuite', () => {
  beforeEach(() => { /* setup */ });
  afterEach(() => { /* cleanup */ });

  it('should do something', () => {
    expect(actual).toBe(expected);
  });
});

// Common Matchers
expect(x).toBe(y);              // x === y
expect(x).toEqual(y);           // Deep equal
expect(x).toBeTruthy();         // x is truthy
expect(x).toContain(y);         // x contains y
expect(x).not.toBe(y);          // x !== y

// Spies
spyOn(obj, 'method');
expect(obj.method).toHaveBeenCalled();
expect(obj.method).toHaveBeenCalledWith(arg);
expect(obj.method).toHaveBeenCalledTimes(n);

// Async
fakeAsync(() => { tick(ms); });
async () => { await promise; };
(done) => { promise.then(() => done()); };
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Tests not found | Ensure files end with `.spec.ts` |
| HTTP tests fail | Import `HttpClientTestingModule` |
| DOM not updated | Call `fixture.detectChanges()` |
| Async timeout | Use `fakeAsync/tick` or increase timeout |
| Spy not working | Ensure `spyOn` is called before method |

---

## Resources

- [Jasmine Documentation](https://jasmine.github.io/)
- [Angular Testing Guide](https://angular.io/guide/testing)
- [Karma Configuration](https://karma-runner.github.io/)

---

## Development Commands

### Server & Build

```bash
# Start development server
ng serve

# Start on specific port
ng serve --port 4300

# Build for development
ng build

# Build for production
ng build --configuration production

# Build and watch for changes
ng build --watch
```

### Testing Commands

```bash
# Run tests in watch mode (default)
npm test

# Run tests once (CI/CD)
npm test -- --no-watch

# Run tests in headless browser
npm test -- --no-watch --browsers=ChromeHeadless

# Run with code coverage
npm test -- --code-coverage

# Run with code coverage (headless)
npm test -- --no-watch --code-coverage --browsers=ChromeHeadless

# Run specific test file
npm test -- --include=src/app/vehicle/vehicle.component.spec.ts

# Run tests matching pattern
npm test -- --include=**/*.component.spec.ts
```

### Code Coverage

```bash
# Generate coverage report
npm test -- --no-watch --code-coverage

# Coverage report location
# Open: coverage/jasmine/index.html
```

Coverage report shows:
- **Statements**: % of code statements executed
- **Branches**: % of if/else branches covered
- **Functions**: % of functions called
- **Lines**: % of lines executed

### Code Generation

```bash
# Generate component
ng generate component component-name
ng g c component-name

# Generate service
ng generate service service-name
ng g s service-name

# Generate module
ng generate module module-name
ng g m module-name

# Generate pipe
ng generate pipe pipe-name

# Generate directive
ng generate directive directive-name

# Generate with spec file (default)
ng g c my-component

# Generate without spec file
ng g c my-component --skip-tests
```

### Linting & Formatting

```bash
# Run linter (if configured)
ng lint

# Check TypeScript compilation
npx tsc --noEmit
```

### Useful Shortcuts

| Command | Shortcut |
|---------|----------|
| `ng generate component` | `ng g c` |
| `ng generate service` | `ng g s` |
| `ng generate module` | `ng g m` |
| `ng generate pipe` | `ng g p` |
| `ng generate directive` | `ng g d` |

---

**Run tests:** `npm test`

**Total tests in project:** 72
