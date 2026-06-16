# GIC V&V Chat Bot - Project Guidelines

## Project Overview

This is a professional chatbot interface designed for GIC (V&V - Verification & Validation). The chatbot features a clean, modern design with a mobile-first approach, presented in a phone-like container with a professional green, white, and dark grey color scheme.

---

## Design System

### Color Palette

The project uses a consistent three-color scheme throughout:

- **Primary Green**: `#10B981` (Emerald 500)
  - Used for: Primary buttons, accents, highlights, gradients
  - Variations: `#059669` (darker), `#10B981/10` (10% opacity for backgrounds)

- **Dark Grey**: `#374151` (Gray 700)
  - Used for: Text, borders, secondary elements, header backgrounds
  - Variations: `#1f2937` (darker for outer backgrounds)

- **White**: `#FFFFFF`
  - Used for: Backgrounds, text on colored surfaces, clean spaces
  - Variations: `white/60`, `white/70`, `white/80` for opacity variations

### Typography

- **Font Family**: System default (inherited from Tailwind)
- **Sizes**:
  - Header title: `text-sm` (14px)
  - Subtitle: `text-xs` (12px)
  - Message text: `text-sm` (14px)
  - Helper text: `text-xs` (12px)
  - Logo text: `text-lg` (18px)

### Spacing & Sizing

- **Container**: Max-width `md` (448px), Height `800px`
- **Border Radius**:
  - Container: `32px` (rounded-[32px])
  - Buttons: `12px` (rounded-xl)
  - Message bubbles: `16px` (rounded-2xl)
  - Cards: `12px` (rounded-xl)
- **Button Sizes**: `h-10 w-10` (40px × 40px)
- **Padding**: Generally `p-3` or `p-4` for sections

---

## Component Structure

### Main Components

1. **ChatInterface** (`/src/app/components/ChatInterface.tsx`)
   - Main container component
   - Handles all chat functionality
   - Contains all sub-components

### Layout Sections

#### 1. Container
- Phone-like design with rounded corners
- Border: 8px solid dark grey
- Centered on screen with gradient background
- Fixed dimensions for consistent mobile appearance

#### 2. Decorative Elements
- **Flowing Patterns** (Top Left)
  - SVG-based flowing shapes
  - Uses all three colors with opacity
  - Creates visual interest without overwhelming
  
- **Robot Icon** (Top Left)
  - Small decorative robot character
  - Positioned at top-8 left-8
  - Uses green, dark grey, and white colors

#### 3. Header
- Gradient background: `from-[#374151] via-[#10B981] to-[#374151]`
- Contains:
  - GIC Logo (white background box)
  - Title: "GIC V&V Chat Bot for *** _ ___."
  - Subtitle: "Verification & Validation Assistant"

#### 4. Messages Area
- Scrollable container
- Gradient background: `from-gray-50 to-white`
- Message bubbles with timestamps
- Bot messages include robot avatar icon

#### 5. Input Area
- Fixed at bottom
- Border top with green accent
- Contains all interaction buttons aligned horizontally

---

## Features

### 1. Chat Functionality

**Message Structure:**
```typescript
interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}
```

**Message Display:**
- User messages: Right-aligned, green gradient background
- Bot messages: Left-aligned, white background with border, includes robot avatar
- Timestamps: Small text below each message

### 2. Input Methods

The chatbot supports multiple input methods, all aligned on the same Y-axis:

1. **File Upload** (Paperclip icon)
   - Accepts: images, PDFs, documents
   - Positioned: Left side

2. **Text Input** (Center)
   - Main message input field
   - Enter key to send
   - Placeholder: "Type your message..."

3. **Voice Input** (Microphone icon)
   - Audio input capability
   - Positioned: Before parameter button

4. **Parameter Search** (Settings icon)
   - NEW FEATURE
   - Opens modal for object parameter lookup
   - Positioned: Before send button

5. **Send Button** (Arrow icon)
   - Green gradient background
   - Positioned: Right end

### 3. Parameter Search Feature

**Purpose**: Look up available parameters for different objects

**How it works:**
1. Click the Settings/Parameter button
2. Modal opens with search interface
3. Enter object name (e.g., "user", "vehicle", "sensor")
4. Press Enter to search
5. Display list of available parameters

**Supported Objects** (can be extended):
- `user`: id, name, email, role, status, created_at, updated_at
- `vehicle`: vin, make, model, year, color, mileage, fuel_type
- `order`: order_id, customer_id, total_amount, status, shipping_address, payment_method
- `product`: product_id, name, description, price, stock_quantity, category
- `sensor`: sensor_id, type, location, value, unit, timestamp, status
- `test`: test_id, name, status, start_time, end_time, result, parameters

**Modal Design:**
- Semi-transparent dark overlay
- White rounded card
- Search input with Enter to search
- Green-accented parameter cards
- Close button (X icon) in header

---

## UI/UX Guidelines

### Visual Hierarchy

1. **Primary Actions**: Green gradient buttons (Send)
2. **Secondary Actions**: Outlined buttons with hover effects (File, Mic, Parameters)
3. **Content**: Messages with clear sender distinction
4. **Helper Text**: Small, grey, centered text

### Interaction States

**Buttons:**
- Default: Border with icon
- Hover: Green border, green background (10% opacity)
- Active: Green gradient (primary actions)

**Inputs:**
- Default: Grey border, light background
- Focus: Green border, green ring

### Responsive Behavior

- Container is fixed width/height for mobile appearance
- Content scrolls within the messages area
- Input area remains fixed at bottom
- Modal covers entire container when open

---

## Development Guidelines

### File Structure

```
/src
  /app
    /components
      ChatInterface.tsx       # Main chat component
      /ui
        button.tsx           # Button component
        input.tsx            # Input component
  /styles
    fonts.css               # Font imports only
    theme.css              # Theme tokens
  /imports
    image.png              # Reference images
    image-1.png            # Design references
```

### State Management

Current state variables:
- `message`: Current input text
- `messages`: Array of all messages
- `isParameterModalOpen`: Modal visibility
- `objectSearch`: Current search term
- `parameters`: Found parameters list

### Component Props

**Button Component:**
- `variant`: "outline" | "ghost" | default
- `size`: "icon" | default
- `className`: Custom Tailwind classes

**Input Component:**
- `value`: Controlled input value
- `onChange`: Handler function
- `onKeyPress`: Keyboard event handler
- `placeholder`: Placeholder text
- `className`: Custom Tailwind classes

### Code Style

1. **Imports**: Group by category (icons, React, components)
2. **State**: Define all state variables at top of component
3. **Handlers**: Define handler functions before return statement
4. **JSX**: Use clear semantic structure with comments
5. **Styling**: Use Tailwind utility classes, no inline styles
6. **Colors**: Always use the three-color palette, avoid random colors

---

## Extending the Chatbot

### Adding New Objects to Parameter Search

Edit the `parameterDatabase` object in ChatInterface.tsx:

```typescript
const parameterDatabase: Record<string, string[]> = {
  new_object: ["param1", "param2", "param3"],
  // ... other objects
};
```

### Adding New Input Methods

1. Add button to input area alongside existing buttons
2. Keep height consistent: `h-10 w-10`
3. Use `rounded-xl` for consistency
4. Follow hover pattern: `hover:border-[#10B981] hover:bg-[#10B981]/10`

### Customizing Messages

Modify the `Message` interface to include additional fields:
```typescript
interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  // Add new fields here
}
```

### Styling Customizations

**Colors**: Update color values in all instances:
- Replace `#10B981` for different primary color
- Replace `#374151` for different dark color
- Maintain consistency across all components

**Sizes**: Adjust container dimensions:
```typescript
<div className="relative w-full max-w-md h-[800px]...">
```

---

## Best Practices

### Do's ✓

- Maintain the three-color scheme consistently
- Keep button sizes uniform (h-10 w-10)
- Use rounded corners for modern feel
- Include timestamps on messages
- Provide visual feedback on interactions
- Use meaningful placeholders
- Keep modal layouts clean and focused

### Don'ts ✗

- Don't add colors outside the palette
- Don't make buttons different sizes
- Don't remove the robot avatar from bot messages
- Don't change border radius inconsistently
- Don't overcrowd the input area
- Don't hide important actions
- Don't forget hover states

---

## Testing Checklist

- [ ] Chat messages display correctly for both user and bot
- [ ] File upload button triggers file picker
- [ ] Voice input button responds to clicks
- [ ] Parameter modal opens and closes properly
- [ ] Object search returns correct parameters
- [ ] Enter key sends messages in chat input
- [ ] Enter key searches in parameter modal
- [ ] Scroll works in messages area
- [ ] All buttons have proper hover effects
- [ ] Mobile container displays centered
- [ ] Robot icon appears on bot messages
- [ ] Timestamps format correctly

---

## Future Enhancements

Consider adding:
- Real backend integration for parameters
- Voice recording functionality
- File preview after upload
- Message editing/deletion
- Chat history persistence
- Multiple chat sessions
- Export chat functionality
- Theme switching (light/dark)
- Typing indicators
- Read receipts
- Emoji support
- Code snippet formatting
- Link preview cards

---

## Support & Maintenance

### Common Issues

**Modal not closing:**
- Check `isParameterModalOpen` state
- Verify X button onClick handler

**Parameters not displaying:**
- Confirm object name matches database keys (lowercase)
- Check `handleParameterSearch` function

**Styling inconsistencies:**
- Verify Tailwind classes are correct
- Check for conflicting CSS
- Ensure color values match palette

### Performance Considerations

- Keep message array efficient (consider pagination for 100+ messages)
- Optimize re-renders using React.memo if needed
- Lazy load parameter data if database grows large

---

## Version History

**v1.0** - Initial Release
- Basic chat interface
- Three-color design system
- Mobile-style container
- Robot decorative elements

**v1.1** - Input Methods
- File upload
- Voice input
- Multiple input options

**v1.2** - Parameter Search
- Parameter button
- Search modal
- Object parameter lookup
- Mock parameter database

---

## Contact & Credits

**Project**: GIC V&V Chat Bot
**Purpose**: Verification & Validation Assistant
**Design System**: Green (#10B981), Dark Grey (#374151), White (#FFFFFF)
**Framework**: React + TypeScript + Tailwind CSS
**License**: [Your License Here]

---

*Last Updated: June 8, 2026*
