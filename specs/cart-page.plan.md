# Swag Labs Cart Page Test Plan

## Application Overview

Test plan for the Swag Labs cart page (https://www.saucedemo.com/cart.html). Page shows "Your Cart", QTY/Description headers, item rows (qty, name, description, price, Remove button), "Continue Shopping" and "Checkout" buttons, and a cart badge in the header. Item names link to the product detail page. Cart state is kept client-side (browser storage). All scenarios start from the seed state (logged in as standard_user, empty cart, on inventory page) unless stated otherwise.

## Test Scenarios

### 1. Add and Remove Items

**Seed:** `tests/seed.spec.ts`

#### 1.1. Single item added from inventory appears in cart

**File:** `tests/cart/add-single-item.spec.ts`

**Steps:**
  1. On the inventory page click 'Add to cart' for Sauce Labs Backpack.
    - expect: Button text changes to 'Remove'.
    - expect: Cart badge shows 1.
  2. Click the cart icon.
    - expect: URL is /cart.html and heading 'Your Cart' is visible.
    - expect: One row: qty 1, Sauce Labs Backpack, its description, $29.99, a Remove button.

#### 1.2. Multiple items added are all listed with correct prices

**File:** `tests/cart/add-multiple-items.spec.ts`

**Steps:**
  1. Add Backpack, Bike Light and Bolt T-Shirt from inventory, then open the cart.
    - expect: Three rows listed in the order added.
    - expect: Prices are $29.99, $9.99, $15.99; each qty is 1.
    - expect: Badge shows 3.

#### 1.3. Add all six products

**File:** `tests/cart/add-all-items.spec.ts`

**Steps:**
  1. Add all six products and open the cart.
    - expect: Six rows displayed; badge shows 6.
    - expect: Sum of displayed prices equals $129.94.

#### 1.4. Remove a single item from the cart

**File:** `tests/cart/remove-single-item.spec.ts`

**Steps:**
  1. Add Backpack and Bike Light, open cart, click Remove on Backpack.
    - expect: Backpack row disappears; Bike Light remains.
    - expect: Badge shows 1.

#### 1.5. Remove all items one by one

**File:** `tests/cart/remove-all-items.spec.ts`

**Steps:**
  1. Add two items, open cart, click Remove on each.
    - expect: No item rows remain.
    - expect: Cart badge disappears.
    - expect: Continue Shopping and Checkout buttons still visible.

#### 1.6. Item removed in cart shows 'Add to cart' on inventory

**File:** `tests/cart/remove-syncs-inventory.spec.ts`

**Steps:**
  1. Add Backpack, open cart, Remove it, click Continue Shopping.
    - expect: Backpack button reads 'Add to cart' again.
    - expect: Badge is absent.

#### 1.7. Remove middle item preserves order of the rest

**File:** `tests/cart/remove-middle-item.spec.ts`

**Steps:**
  1. Add three items, remove the second in cart.
    - expect: Remaining two items keep their original relative order.

### 2. Cart Badge Counter

**Seed:** `tests/seed.spec.ts`

#### 2.1. Badge hidden when cart is empty

**File:** `tests/cart/badge-empty.spec.ts`

**Steps:**
  1. Open /cart.html with empty cart.
    - expect: No numeric badge; cart icon accessible name is 'Cart, empty' (on inventory).

#### 2.2. Badge increments and decrements with add/remove

**File:** `tests/cart/badge-count.spec.ts`

**Steps:**
  1. Add 3 items one at a time, noting the badge after each; then remove one in the cart.
    - expect: Badge reads 1, 2, 3 and then 2 after removal.

#### 2.3. Badge is visible on cart page and matches row count

**File:** `tests/cart/badge-matches-rows.spec.ts`

**Steps:**
  1. Add 4 items and open cart.
    - expect: Badge value equals number of rows (4).

### 3. Navigation

**Seed:** `tests/seed.spec.ts`

#### 3.1. Continue Shopping returns to inventory and keeps cart

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. Add an item, open cart, click 'Continue Shopping'.
    - expect: URL is /inventory.html.
    - expect: Badge still shows 1 and the item's button reads 'Remove'.

#### 3.2. Checkout button goes to checkout step one with items

**File:** `tests/cart/checkout-button.spec.ts`

**Steps:**
  1. Add an item, open cart, click 'Checkout'.
    - expect: URL is /checkout-step-one.html.
    - expect: Form with First Name, Last Name, Postal Code is shown.

#### 3.3. Checkout with empty cart

**File:** `tests/cart/checkout-empty-cart.spec.ts`

**Steps:**
  1. With an empty cart open /cart.html and click Checkout.
    - expect: Document actual behavior: standard Saucedemo allows proceeding to checkout step one with an empty cart (potential defect; record and flag).

#### 3.4. Cancel on checkout returns to cart with items intact

**File:** `tests/cart/checkout-cancel-returns.spec.ts`

**Steps:**
  1. Add an item, click Checkout, then click Cancel.
    - expect: Returned to /cart.html with the item still listed.

#### 3.5. Item name link opens product details

**File:** `tests/cart/item-details-link.spec.ts`

**Steps:**
  1. Add Backpack, open cart, click the item name 'Sauce Labs Backpack'.
    - expect: URL matches /inventory-item.html?id=4.
    - expect: Details page shows same name, description and price $29.99.
  2. Click 'Back to products' (or browser Back).
    - expect: Returns to inventory/cart without losing cart contents.

#### 3.6. Remove from product details page reflects in cart

**File:** `tests/cart/details-remove-sync.spec.ts`

**Steps:**
  1. Add item, open it via cart link, click Remove on the details page, open cart.
    - expect: Cart is empty and badge hidden.

#### 3.7. Menu actions from cart page

**File:** `tests/cart/menu-actions.spec.ts`

**Steps:**
  1. Add item, open cart, open burger menu, click 'All Items'; return to cart, click 'Reset App State'.
    - expect: All Items goes to inventory.
    - expect: Reset App State empties the cart and badge (may require reload to refresh buttons; note behavior).
  2. Click 'Logout'.
    - expect: Redirected to login page.

### 4. Empty Cart and Persistence

**Seed:** `tests/seed.spec.ts`

#### 4.1. Empty cart page display

**File:** `tests/cart/empty-cart.spec.ts`

**Steps:**
  1. Navigate directly to /cart.html with no items.
    - expect: Headers 'Your Cart', 'QTY', 'Description' visible.
    - expect: No item rows; Continue Shopping and Checkout are visible.

#### 4.2. Cart persists after page reload

**File:** `tests/cart/persist-reload.spec.ts`

**Steps:**
  1. Add two items, open cart, reload page.
    - expect: Both items and badge 2 remain.

#### 4.3. Cart persists across navigation

**File:** `tests/cart/persist-navigation.spec.ts`

**Steps:**
  1. Add item, go to details, inventory, then cart.
    - expect: Item still present.

#### 4.4. Cart persists in a new tab of same session

**File:** `tests/cart/persist-new-tab.spec.ts`

**Steps:**
  1. Add item, open /cart.html in a new tab of same context.
    - expect: Item is listed (storage shared).

#### 4.5. Cart cleared after logout and fresh login

**File:** `tests/cart/logout-clears.spec.ts`

**Steps:**
  1. Add item, logout, log in again as standard_user, open cart.
    - expect: Record whether cart is retained or cleared (Saucedemo typically retains in local storage); behavior must be consistent.

#### 4.6. Unauthenticated access to cart is blocked

**File:** `tests/cart/unauth-access.spec.ts`

**Steps:**
  1. In a fresh context without login navigate to /cart.html.
    - expect: Redirected to login with error "You can only access '/cart.html' when you are logged in."

### 5. Different Users

**Seed:** `tests/seed.spec.ts`

#### 5.1. problem_user cart behavior

**File:** `tests/cart/problem-user.spec.ts`

**Steps:**
  1. Log in as problem_user / secret_sauce, add Backpack and Bike Light, open cart.
    - expect: Verify items, prices and badge; known issues: some Add/Remove buttons may not work and images are wrong. Record which items fail to add/remove.
  2. Click Remove on each item.
    - expect: Document whether items are actually removed (known defect: Remove may fail for some items).

#### 5.2. performance_glitch_user cart works with delay

**File:** `tests/cart/performance-user.spec.ts`

**Steps:**
  1. Log in as performance_glitch_user, add item, open cart, checkout.
    - expect: Cart displays correctly; pages load slower but succeed.

#### 5.3. error_user cart behavior

**File:** `tests/cart/error-user.spec.ts`

**Steps:**
  1. Log in as error_user, add several items, remove some from cart.
    - expect: Document any failed adds/removes or errors compared with standard_user.

#### 5.4. visual_user cart layout

**File:** `tests/cart/visual-user.spec.ts`

**Steps:**
  1. Log in as visual_user, add items, open cart.
    - expect: Compare layout/prices with standard_user; record visual differences.

#### 5.5. locked_out_user cannot reach cart

**File:** `tests/cart/locked-out.spec.ts`

**Steps:**
  1. Attempt login as locked_out_user.
    - expect: Error 'Sorry, this user has been locked out.'; cart not accessible.

#### 5.6. Cart is isolated per user session

**File:** `tests/cart/user-isolation.spec.ts`

**Steps:**
  1. Add item as standard_user, logout, login as problem_user, open cart.
    - expect: Record whether standard_user's items leak into other user's cart.

### 6. Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 6.1. Rapid repeated clicks on Remove/Add

**File:** `tests/cart/rapid-clicks.spec.ts`

**Steps:**
  1. Double-click Add to cart then quickly click Remove on inventory.
    - expect: Badge and button state consistent, never negative or stale.

#### 6.2. Browser Back/Forward around cart

**File:** `tests/cart/history-navigation.spec.ts`

**Steps:**
  1. Add item, open cart, remove it, press browser Back.
    - expect: Inventory shows 'Add to cart' (no stale Remove state).

#### 6.3. Tampered cart storage

**File:** `tests/cart/tampered-storage.spec.ts`

**Steps:**
  1. Set localStorage 'cart-contents' to invalid JSON or non-existent product id, reload /cart.html.
    - expect: Page does not crash; invalid entries handled gracefully; record console errors.

#### 6.4. Layout on mobile and narrow viewports

**File:** `tests/cart/responsive.spec.ts`

**Steps:**
  1. Set viewport to 375x667 with items in cart.
    - expect: Rows, Remove, Continue Shopping and Checkout remain visible and clickable without overlap.

#### 6.5. Keyboard accessibility

**File:** `tests/cart/keyboard.spec.ts`

**Steps:**
  1. Tab through the cart page and activate Remove, Continue Shopping with Enter.
    - expect: All controls reachable with visible focus and activate correctly.

#### 6.6. Console errors on cart page

**File:** `tests/cart/console-errors.spec.ts`

**Steps:**
  1. Load /cart.html and read console.
    - expect: Observed: 1 console error during exploration (likely third-party/analytics); record message and confirm it does not affect functionality.

#### 6.7. Direct URL with query/hash

**File:** `tests/cart/url-variations.spec.ts`

**Steps:**
  1. Open /cart.html?x=1 and /cart.html#top.
    - expect: Page renders normally with cart contents.

## Розмітка плану (ЛР10, крок 4)

Усього сценаріїв у плані: 36 (агент у підсумку назвав 33 — помилка підрахунку).

| Категорія | К-сть | Сценарії |
|---|---|---|
| Уже покрито наявними тестами | 4 | 1.4 (order-overview: видалення в кошику), 2.2 (inventory: лічильник), 3.2 (checkout.spec: кнопка Checkout), 5.5 (login.spec: locked_out_user) |
| Корисні й нові | 20 | 1.1, 1.2, 1.3, 1.5, 1.6, 1.7, 2.1, 2.3, 3.1, 3.3, 3.4, 3.5, 3.6, 3.7, 4.1, 4.2, 4.3, 4.4, 4.6, 6.2 |
| Зайві або неможливі | 12 | 5.1, 5.3, 5.4, 5.6, 4.5, 6.1, 6.3 — очікуваний результат «зафіксувати поведінку» (оракула немає, перевіряти нічого); 5.2 — дублює наскрізне оформлення, лише повільніше; 6.4, 6.5, 6.7 — поза обсягом проєкту (десктопні сценарії), низька цінність; 6.6 — консольна помилка стороннього скрипта, нестабільна перевірка |

Підсумок: 4 + 20 + 12 = 36.
