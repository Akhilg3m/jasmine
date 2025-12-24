import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { LearningComponent } from './learning.component';

/**
 * =====================================================
 * JASMINE TESTING TUTORIAL - FOR FIRST TIME LEARNERS
 * =====================================================
 *
 * This file contains examples of all common Jasmine matchers
 * and testing patterns organized by category.
 *
 * Structure of a test:
 * - describe() : Groups related tests together (test suite)
 * - it()       : Individual test case
 * - expect()   : Makes an assertion
 * - matcher    : Compares actual vs expected value
 *
 * Pattern: expect(actualValue).matcher(expectedValue)
 */

describe('LearningComponent', () => {
  let component: LearningComponent;
  let fixture: ComponentFixture<LearningComponent>;

  // beforeEach runs before EACH test
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LearningComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(LearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // =====================================================
  // SECTION 1: BASIC MATCHERS
  // =====================================================

  describe('1. Basic Matchers', () => {

    // toBeTruthy - Passes if value is truthy (not null, undefined, 0, '', false)
    it('toBeTruthy - should check if component exists', () => {
      expect(component).toBeTruthy();
      expect('hello').toBeTruthy();
      expect(1).toBeTruthy();
      expect({}).toBeTruthy();
    });

    // toBeFalsy - Passes if value is falsy
    it('toBeFalsy - should check falsy values', () => {
      expect(null).toBeFalsy();
      expect(undefined).toBeFalsy();
      expect(0).toBeFalsy();
      expect('').toBeFalsy();
      expect(false).toBeFalsy();
    });

    // toBe - Strict equality (===), use for primitives
    it('toBe - should check strict equality for primitives', () => {
      expect(5).toBe(5);
      expect('hello').toBe('hello');
      expect(true).toBe(true);
      expect(component.title).toBe('Learning Jasmine');
    });

    // toEqual - Deep equality, use for objects and arrays
    it('toEqual - should check deep equality for objects/arrays', () => {
      const obj1 = { a: 1, b: 2 };
      const obj2 = { a: 1, b: 2 };
      expect(obj1).toEqual(obj2);  // Passes (same content)
      // expect(obj1).toBe(obj2);  // Would FAIL (different references)

      const arr1 = [1, 2, 3];
      const arr2 = [1, 2, 3];
      expect(arr1).toEqual(arr2);
    });

    // toBeTrue / toBeFalse - Explicit boolean checks
    it('toBeTrue/toBeFalse - should check boolean values', () => {
      expect(true).toBeTrue();
      expect(false).toBeFalse();
      expect(component.isActive).toBeFalse();  // Initial value
    });

    // toBeNull / toBeUndefined / toBeDefined
    it('toBeNull/toBeUndefined/toBeDefined - should check null and undefined', () => {
      const nullVar = null;
      const undefinedVar = undefined;
      const definedVar = 'value';

      expect(nullVar).toBeNull();
      expect(undefinedVar).toBeUndefined();
      expect(definedVar).toBeDefined();
      expect(definedVar).not.toBeNull();
    });
  });

  // =====================================================
  // SECTION 2: NUMBER MATCHERS
  // =====================================================

  describe('2. Number Matchers', () => {

    it('toBeGreaterThan - should check if number is greater', () => {
      expect(10).toBeGreaterThan(5);
      expect(component.add(5, 5)).toBeGreaterThan(9);
    });

    it('toBeLessThan - should check if number is less', () => {
      expect(5).toBeLessThan(10);
      expect(component.count).toBeLessThan(1);
    });

    it('toBeGreaterThanOrEqual - should check >=', () => {
      expect(10).toBeGreaterThanOrEqual(10);
      expect(10).toBeGreaterThanOrEqual(5);
    });

    it('toBeLessThanOrEqual - should check <=', () => {
      expect(5).toBeLessThanOrEqual(5);
      expect(5).toBeLessThanOrEqual(10);
    });

    // toBeCloseTo - For floating point comparisons (avoids JS precision issues)
    it('toBeCloseTo - should handle floating point precision', () => {
      const result = 0.1 + 0.2;  // = 0.30000000000000004 in JS
      expect(result).toBeCloseTo(0.3, 5);  // 5 decimal precision
      expect(3.14159).toBeCloseTo(3.14, 2);
    });

    it('toBeNaN - should check if value is NaN', () => {
      expect(NaN).toBeNaN();
      expect(0 / 0).toBeNaN();
      expect(parseInt('hello')).toBeNaN();
    });

    it('toBePositiveInfinity/toBeNegativeInfinity', () => {
      expect(1 / 0).toBePositiveInfinity();
      expect(-1 / 0).toBeNegativeInfinity();
    });
  });

  // =====================================================
  // SECTION 3: STRING MATCHERS
  // =====================================================

  describe('3. String Matchers', () => {

    it('toContain - should check if string contains substring', () => {
      const message = 'Hello World';
      expect(message).toContain('World');
      expect(message).toContain('Hello');
      expect(message).not.toContain('Goodbye');
    });

    it('toMatch - should match regular expressions', () => {
      const email = 'test@example.com';
      const phone = '123-456-7890';

      expect(email).toMatch(/@/);                        // Contains @
      expect(email).toMatch(/\w+@\w+\.\w+/);             // Email pattern
      expect(phone).toMatch(/\d{3}-\d{3}-\d{4}/);        // Phone pattern
      expect('Hello123').toMatch(/[A-Za-z]+\d+/);        // Letters then numbers
    });

    it('should check string length', () => {
      const str = 'Hello';
      expect(str.length).toBe(5);
      expect(str.length).toBeGreaterThan(0);
    });
  });

  // =====================================================
  // SECTION 4: ARRAY MATCHERS
  // =====================================================

  describe('4. Array Matchers', () => {

    it('toContain - should check if array contains item', () => {
      const fruits = ['apple', 'banana', 'orange'];
      expect(fruits).toContain('banana');
      expect(fruits).not.toContain('grape');
    });

    it('should check array length', () => {
      const numbers = [1, 2, 3, 4, 5];
      expect(numbers.length).toBe(5);

      expect(component.items.length).toBe(0);  // Initially empty
    });

    it('should check first and last elements', () => {
      const arr = [10, 20, 30];
      expect(arr[0]).toBe(10);               // First element
      expect(arr[arr.length - 1]).toBe(30);  // Last element
    });

    it('toEqual - should compare array contents', () => {
      const arr1 = [1, 2, 3];
      const arr2 = [1, 2, 3];
      const arr3 = [3, 2, 1];

      expect(arr1).toEqual(arr2);        // Same order = equal
      expect(arr1).not.toEqual(arr3);    // Different order = not equal
    });

    it('jasmine.arrayContaining - should check partial array match', () => {
      const numbers = [1, 2, 3, 4, 5];
      expect(numbers).toEqual(jasmine.arrayContaining([2, 4]));  // Contains 2 and 4
      expect(numbers).toEqual(jasmine.arrayContaining([1, 5]));  // Contains 1 and 5
    });
  });

  // =====================================================
  // SECTION 5: OBJECT MATCHERS
  // =====================================================

  describe('5. Object Matchers', () => {

    it('should check object properties', () => {
      const user = { name: 'John', age: 25, city: 'NYC' };

      expect(user.name).toBe('John');
      expect(user.age).toBe(25);
      expect(user.city).toBeDefined();
    });

    it('toEqual - should compare entire objects', () => {
      const user1 = { name: 'John', age: 25 };
      const user2 = { name: 'John', age: 25 };

      expect(user1).toEqual(user2);
      expect(component.user).toEqual({ name: 'John', age: 25 });
    });

    it('jasmine.objectContaining - should check partial object match', () => {
      const user = { name: 'John', age: 25, city: 'NYC', country: 'USA' };

      // Only check some properties
      expect(user).toEqual(jasmine.objectContaining({
        name: 'John',
        age: 25
      }));
    });

    it('should check number of object keys', () => {
      const obj = { a: 1, b: 2, c: 3 };
      expect(Object.keys(obj).length).toBe(3);
    });
  });

  // =====================================================
  // SECTION 6: NEGATION WITH .not
  // =====================================================

  describe('6. Negation with .not', () => {

    it('should negate any matcher', () => {
      expect(5).not.toBe(10);
      expect('hello').not.toContain('xyz');
      expect([1, 2, 3]).not.toContain(99);
      expect({ a: 1 }).not.toEqual({ a: 2 });
      expect(undefined).not.toBeDefined();
      expect('test').not.toBeNull();
    });
  });

  // =====================================================
  // SECTION 7: FUNCTION RETURN VALUE TESTS
  // =====================================================

  describe('7. Function Return Value Tests', () => {

    it('should test string return value', () => {
      const result = component.greet('Alice');
      expect(result).toBe('Hello, Alice!');
      expect(result).toContain('Alice');
    });

    it('should test number return value', () => {
      expect(component.add(2, 3)).toBe(5);
      expect(component.add(-1, 1)).toBe(0);
      expect(component.add(0, 0)).toBe(0);
    });

    it('should test object return value', () => {
      const user = component.getUser();
      expect(user).toEqual({ name: 'John', age: 25 });
      expect(user.name).toBe('John');
    });
  });

  // =====================================================
  // SECTION 8: STATE CHANGE TESTS
  // =====================================================

  describe('8. State Change Tests', () => {

    it('should test increment changes count', () => {
      expect(component.count).toBe(0);  // Before

      component.increment();
      expect(component.count).toBe(1);  // After

      component.increment();
      component.increment();
      expect(component.count).toBe(3);  // After multiple calls
    });

    it('should test toggle changes boolean', () => {
      expect(component.isActive).toBeFalse();  // Initial

      component.toggle();
      expect(component.isActive).toBeTrue();   // After first toggle

      component.toggle();
      expect(component.isActive).toBeFalse();  // After second toggle
    });

    it('should test array modifications', () => {
      expect(component.items).toEqual([]);

      component.addItem('Apple');
      expect(component.items).toContain('Apple');
      expect(component.items.length).toBe(1);

      component.addItem('Banana');
      expect(component.items).toEqual(['Apple', 'Banana']);

      component.removeItem('Apple');
      expect(component.items).toEqual(['Banana']);
      expect(component.items).not.toContain('Apple');
    });
  });

  // =====================================================
  // SECTION 9: SPY TESTS (MOCKING)
  // =====================================================

  describe('9. Spy Tests (Mocking)', () => {

    // Basic spy - check if method was called
    it('spyOn - should check if method was called', () => {
      spyOn(component, 'increment');

      component.increment();

      expect(component.increment).toHaveBeenCalled();
    });

    // Check arguments passed to method
    it('toHaveBeenCalledWith - should check call arguments', () => {
      spyOn(component, 'greet');

      component.greet('Alice');

      expect(component.greet).toHaveBeenCalledWith('Alice');
    });

    // Count number of calls
    it('toHaveBeenCalledTimes - should count method calls', () => {
      spyOn(component, 'increment');

      component.increment();
      component.increment();
      component.increment();

      expect(component.increment).toHaveBeenCalledTimes(3);
    });

    // Return fake value from spy
    it('and.returnValue - should return fake value', () => {
      spyOn(component, 'add').and.returnValue(999);

      const result = component.add(2, 3);

      expect(result).toBe(999);  // Returns fake value, not 5
    });

    // Call through to real implementation
    it('and.callThrough - should call real method', () => {
      spyOn(component, 'add').and.callThrough();

      const result = component.add(2, 3);

      expect(component.add).toHaveBeenCalled();
      expect(result).toBe(5);  // Real return value
    });

    // Call fake function instead
    it('and.callFake - should call custom function', () => {
      spyOn(component, 'greet').and.callFake((name: string) => {
        return `Hi ${name}!`;  // Custom implementation
      });

      const result = component.greet('Bob');

      expect(result).toBe('Hi Bob!');
    });
  });

  // =====================================================
  // SECTION 10: DOM / TEMPLATE TESTS
  // =====================================================

  describe('10. DOM / Template Tests', () => {

    it('should check if element exists', () => {
      const heading = fixture.debugElement.query(By.css('h1'));
      expect(heading).toBeTruthy();
    });

    it('should check element text content', () => {
      const heading = fixture.debugElement.query(By.css('h1'));
      expect(heading.nativeElement.textContent).toBe('Learning Jasmine');
    });

    it('should check if button exists', () => {
      const incrementBtn = fixture.debugElement.query(By.css('.increment-btn'));
      expect(incrementBtn).toBeTruthy();
      expect(incrementBtn.nativeElement.textContent).toContain('Increment');
    });

    it('should update DOM after change detection', () => {
      const countEl = fixture.debugElement.query(By.css('.count'));
      expect(countEl.nativeElement.textContent).toContain('0');

      component.count = 5;
      fixture.detectChanges();  // Trigger change detection

      expect(countEl.nativeElement.textContent).toContain('5');
    });

    it('should find multiple elements', () => {
      const buttons = fixture.debugElement.queryAll(By.css('button'));
      expect(buttons.length).toBeGreaterThanOrEqual(2);
    });
  });

  // =====================================================
  // SECTION 11: EVENT TESTS
  // =====================================================

  describe('11. Event Tests', () => {

    it('should call method on button click', () => {
      spyOn(component, 'increment');

      const button = fixture.debugElement.query(By.css('.increment-btn'));
      button.triggerEventHandler('click', null);

      expect(component.increment).toHaveBeenCalled();
    });

    it('should update count when increment button clicked', () => {
      expect(component.count).toBe(0);

      const button = fixture.debugElement.query(By.css('.increment-btn'));
      button.triggerEventHandler('click', null);
      button.triggerEventHandler('click', null);

      expect(component.count).toBe(2);
    });

    it('should toggle status on toggle button click', () => {
      const button = fixture.debugElement.query(By.css('.toggle-btn'));

      expect(component.isActive).toBeFalse();
      button.triggerEventHandler('click', null);
      expect(component.isActive).toBeTrue();
    });
  });

  // =====================================================
  // SECTION 12: ASYNC TESTS
  // =====================================================

  describe('12. Async Tests', () => {

    // Using fakeAsync and tick
    it('fakeAsync/tick - should handle async operations', fakeAsync(() => {
      let result = '';

      component.fetchData().then((data) => {
        result = data;
      });

      tick(100);  // Simulate 100ms passing

      expect(result).toBe('Data loaded');
    }));

    // Using async/await
    it('async/await - should handle promises', async () => {
      const result = await component.fetchData();
      expect(result).toBe('Data loaded');
    });

    // Using done callback
    it('done callback - should handle async', (done) => {
      component.fetchData().then((result) => {
        expect(result).toBe('Data loaded');
        done();  // Signal test is complete
      });
    });
  });

  // =====================================================
  // SECTION 13: EXCEPTION TESTS
  // =====================================================

  describe('13. Exception Tests', () => {

    it('toThrow - should check if function throws', () => {
      const throwingFunction = () => {
        throw new Error('Something went wrong');
      };

      expect(throwingFunction).toThrow();
    });

    it('toThrowError - should check error message', () => {
      const throwingFunction = () => {
        throw new Error('Invalid input');
      };

      expect(throwingFunction).toThrowError('Invalid input');
      expect(throwingFunction).toThrowError(/Invalid/);  // Regex match
    });
  });

  // =====================================================
  // SECTION 14: JASMINE HELPERS
  // =====================================================

  describe('14. Jasmine Helpers', () => {

    it('jasmine.any - should match any instance of type', () => {
      expect(5).toEqual(jasmine.any(Number));
      expect('hello').toEqual(jasmine.any(String));
      expect([]).toEqual(jasmine.any(Array));
      expect({}).toEqual(jasmine.any(Object));
    });

    it('jasmine.anything - should match anything except null/undefined', () => {
      expect(1).toEqual(jasmine.anything());
      expect('test').toEqual(jasmine.anything());
      expect({}).toEqual(jasmine.anything());
      // expect(null).toEqual(jasmine.anything());  // Would FAIL
    });

    it('jasmine.stringMatching - should match string pattern', () => {
      const obj = { message: 'Hello World!' };
      expect(obj).toEqual({
        message: jasmine.stringMatching(/Hello/)
      });
    });
  });
});
