# HealthHive – Simple Viva Notes (Added Features Only)

## 1. REST API Integration
- We use the Open Food Facts API to search for food online.
- `fetch(url)` sends a request to the API.
- `response.json()` converts the response into JavaScript data.
- We show the online results only when our own food list has no match.

## 2. Async/Await
- An API request takes time, so it should not block the page.
- `async` makes a function asynchronous.
- `await` waits for the request or response data before moving to the next line.

## 3. Debounced Search and Request Cancellation
- Debouncing means waiting 300 milliseconds after typing before starting the search.
- This avoids sending a request for every single keystroke.
- `AbortController` cancels the previous API request if the search text changes.

## 4. Loading, Success, Empty and Error States
- Loading: we show “Searching foods...” while the search is running.
- Success: matching foods are displayed.
- Empty: we show “No matching foods found” if there are no results.
- Error: we show a message if the API request fails.

## 5. Input Validation
- Before signup or adding food, we check that required values are entered and numbers are within the allowed range.
- This prevents invalid data from being submitted.

## 6. Unit Testing
- We use Node.js's built-in test runner (`node:test`) and `assert`.
- There are five tests covering API results, short searches, API errors, input validation and signup validation.
- Run them using `npm test`.

## 7. Code Splitting
- In `App.jsx`, pages are loaded using `React.lazy()` instead of loading every page at the start.
- `Suspense` shows “Loading page...” while a page is being downloaded.
- This can make the initial application load smaller.

## Quick Viva Answers
- **Why use an API?** To get food information from an online database.
- **Why use async/await?** Because API requests take time.
- **Why debounce?** To avoid too many searches while typing.
- **Why cancel a request?** So an old search does not waste time after the user changes the text.
- **Why test?** To check that important functions give the expected result.
- **Why lazy loading?** To load a page only when it is needed.

GitHub work is intentionally left to the team. No CSS files were changed for these simplifications.
