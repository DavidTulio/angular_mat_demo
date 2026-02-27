# angular_mat_demo

Angular Material Registration Form Demo — Finals Lab Activity 4

## Getting Started

### Prerequisites
- Node.js (v18+)
- Angular CLI v19+

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/angular_mat_demo.git
cd angular_mat_demo

# Install dependencies
npm install

# Run the dev server
ng serve
```

Then open your browser at `http://localhost:4200`

---

## Angular Material Components Used

### From the Demo (Required)
| Component | Module | Usage |
|-----------|--------|-------|
| `mat-form-field` | `MatFormFieldModule` | Wraps all inputs |
| `matInput` | `MatInputModule` | Text, email, password inputs |
| `mat-radio-group / mat-radio-button` | `MatRadioModule` | Gender selection |
| `mat-datepicker` | `MatDatepickerModule` | Birth date picker |
| `mat-slider` | `MatSliderModule` | Angular skill level (1–10) |
| `mat-raised-button` | `MatButtonModule` | Submit & Reset buttons |

### Extra Components Added (+3)
| Component | Module | Usage |
|-----------|--------|-------|
| `mat-select` | `MatSelectModule` | Country dropdown |
| `mat-checkbox` | `MatCheckboxModule` | Terms & Conditions agreement |
| `matTooltip` | `MatTooltipModule` | Tooltip on submit button |

---

## Features
- Reactive Forms with full validation
- Required field errors with `mat-error`
- Password minimum length enforcement
- Date of birth picker
- Angular skill level slider (1–10)
- Country selection dropdown
- Terms & Conditions checkbox
- Tooltip on the submit button
- Registration summary displayed after successful submission
- Reset button to clear the form
- Responsive design

## File Structure
```
src/
├── app/
│   ├── register/
│   │   ├── register.ts       ← Component logic + validators
│   │   ├── register.html     ← Material form template
│   │   └── register.css      ← Component styles
│   ├── app.ts
│   ├── app.html
│   ├── app.css
│   ├── app.config.ts
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.css
```
