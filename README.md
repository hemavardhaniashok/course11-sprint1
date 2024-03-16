## Practice: Style the Keep-Note App Using styled-components Library

## Context

As you are aware, Keep-Note is a web application that allows users to maintain notes. It is developed as a single-page application using multiple components.
​

#### The stages through which the development process will be carried out are shown below:

- Stage 1: Create basic Keep-Note application to view notes.​
- Stage 2: Manage state of React components to view and search notes.​
- Stage 3: Read data from remote server in the Keep-Note application.​
- Stage 4: Enable unit testing for the Keep-Note application.​
- **Stage 5: Style the Keep-Note application using modern CSS techniques.​**
- Stage 6: Create a simple form with validation to add new notes.​
- Stage 7: Build a complex form with validation in the Keep-Note application.​
- Stage 8: Style the Keep-Note application using Material design ​
- Stage 9: Enable navigation in the Keep-Note application.

In this sprint, we are at stage 5.

Till this stage, the layouts and appearance of UI of the Keep-Note app were defined using the CSS style properties.​

In this stage, apply styles to the Keep-Note components using CSS-in-JS pattern, which provides scoped styling, dynamic styling based on component props, and improved code organization.

## Problem Statement

Style the Keep-Note app components using CSS-in-JS pattern specifically using styled-components, which helps to create reusable and composable styling for React components.

**Below is the expected output**

**Keep-Note Full Page**

![](./screenshots/Keep-Note-styled-page.png)

**Keep-Note Filtered Page**

![](./screenshots/Keep-Note-filtered-page.png)

**Keep-Note: Clear Button Color Changed When Hovered**

![](./screenshots/Keep-Note-Clear-Button-Hovered.png)


### Task Details

Following are the tasks to complete this practice.​

#### Task 1: Install styled-components lirary

Install by giving the following command in the terminal:

    `npm install styled-components`

#### Task 1: Style the Header component:

- Import the `styled-components` inside `Header.js`
- Create styled React components using tagged template literal that uses backticks(`) to define styles
  - Create styled components for header container and span elements
  - Styles can be reused from the earlier solutions of Keep-Note app
- Render the styled components like any other React component within `Header` component

#### Task 2: Style the Footer component

- Import the `styled-components` inside `Footer.js`
- Create styled React components using tagged template literal that uses backticks(`) to define styles
  - Create styled components for footer container, list, list item and anchor elements
  - Styles can be reused from the earlier solutions of Keep-Note app
- Render the styled components like any other React component within `Footer` component

#### Task 3: Style the NoteView component

- Import the `styled-components` inside `NoteView.js`
- Create styled React components using tagged template literal that uses backticks(`) to define styles
  - Create styled components for note view container and `<h2>` elements
  - Styles can be reused from the earlier solutions of Keep-Note app
- Render the styled components like any other React component within `NoteView` component

#### Task 4: Style the NoteList component

- Import the `styled-components` inside `NoteList.js`
- Create styled React components using tagged template literal that uses backticks(`) to define styles
  - Create styled components for list element
  - Styles can be reused from the earlier solutions of Keep-Note app
- Render the styled components like any other React component within `NoteList` component

#### Task 5: Style the NoteCard component

- Import the `styled-components` inside `NoteCard.js`
- Render 2 buttons, one for edit and other for delete using font-awesome icons for each note card.
- Create custom component called `ListItem` and attach the passed `className` prop to the DOM element
- Create styled React components using tagged template literal that uses backticks(`) to define styles
  - Create a styled component for `ListItem` component using the `styled(ListItem)` method
    - Use interpolation to dynamically set the background color based on the `noteStatus` prop for the note card
  - Create a styled component for button element
    - Use interpolation to dynamically set the background color based on the `noteStatus` prop for the buttons
  - When the `noteStatus` is "completed", the background-color is set to "lightseagreen"; otherwise, the background-color is set to "lightgoldenrodyellow"
  - Other styles like padding, margin, border can be reused from the earlier solutions of Keep-Note app
- Render the styled components like any other React component within `NoteCard` component

#### Task 6: Style the SearchNote component

- Import the `styled-components` inside `SearchNote.js`
- Create styled React components using tagged template literal that uses backticks(`) to define styles
  - Create styled components for search box container, input and clear button elements
  - Styles can be reused from the earlier solutions of Keep-Note app
  - Change the color of the clear button when it is hovered and when it is active using (&:hover and &:active) selectors
    - When the clear button is hovered, set the color to black, and
    - When the clear button is active, set the color to red.
- Render the styled components like any other React component within `SearchNote` component
