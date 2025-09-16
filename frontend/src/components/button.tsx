import { useAppContext } from "../context/AppContext";
import { type buttonProp } from "../lib/types";

export default function Button({
    bgColor,
    textColor,
    onClick,
    buttonType = 'Primary',
    buttonState,
    children
}: buttonProp) {
    const { filterButtonState } = useAppContext();

  // Determine styling based on state and context
    const getButtonStyles = () => {
    // Default styles
    let styles = {
        bg: bgColor || 'bg-black',
        text: textColor || 'text-white'
    };
    
    // Handle filter button states (Relevant/Recent)
    if (buttonState === 'Relevant' || buttonState === 'Recent') {
        const isActive = buttonState === filterButtonState;
        styles = {
        bg: isActive ? 'bg-neutral-700' : 'bg-gray-300',
        text: isActive ? 'text-white' : 'text-black'
        };
    }

    return styles;
    };

    const { bg, text } = getButtonStyles();

  // Size classes based on button type
    const sizeClasses = {
        Primary: 'font-semibold px-2 py-1 text-md',
        Secondary: 'p-1 text-xs' // Using text-xs instead of text-[0.55rem] for Tailwind compatibility
    };

    return (
    <button
        onClick={() => onClick(buttonState)}
        className={`
            rounded-sm font-[Roboto] cursor-pointer
            ${bg} ${text}
            ${sizeClasses[buttonType] || ''}
        `}
    >
        {children}
    </button>  
    );
}
