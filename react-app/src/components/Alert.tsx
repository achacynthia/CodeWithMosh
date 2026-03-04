
/**
 * Alert Component
 * 
 * A reusable notification component built with Bootstrap styling.
 * Displays dismissible alert messages with a close button.
 * 
 * Features:
 * - Accepts any ReactNode as children (text, JSX, etc.)
 * - Dismissible with close button functionality
 * - Bootstrap alert styling (alert-primary)
 * - Type-safe props with TypeScript interface
 * 
 * Usage:
 * <Alert onClose={() => setVisible(false)}>
 *   Your message here
 * </Alert>
 */

import React from 'react';

/**
 * Props interface for the Alert component
 * Defines the expected properties and their types
 */
interface Props {
    children: React.ReactNode; // Content to display inside the alert (text, JSX, components)
    onClose: () => void;       // Callback function to handle alert dismissal
}

/**
 * Alert functional component
 * 
 * @param children - The content to display in the alert
 * @param onClose - Function to call when the close button is clicked
 * @returns JSX element representing the alert
 */
const Alert = ({ children, onClose }: Props) => {
  return (
    <div>
      {/* Bootstrap alert with primary styling and dismiss functionality */}
      <div className="alert alert-primary alert-dismissible">
        {/* Alert content - can be text, JSX, or other components */}
        {children}
        
        {/* 
          Close button
          - Uses Bootstrap btn-close class for styling
          - data-bs-dismiss for Bootstrap functionality
          - onClick handler for custom close logic
        */}
        <button 
          type="button" 
          className="btn-close" 
          data-bs-dismiss="alert" 
          onClick={onClose}
        ></button>
      </div>
    </div>
  )
}

// Export the Alert component as default export
// This allows it to be imported and used in other components
export default Alert
