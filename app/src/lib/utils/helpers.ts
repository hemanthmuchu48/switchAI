// Generate a random color for tags
const TAG_COLORS = [
    '#ef4444', // red
    '#f97316', // orange
    '#eab308', // yellow
    '#22c55e', // green
    '#14b8a6', // teal
    '#06b6d4', // cyan
    '#3b82f6', // blue
    '#6366f1', // indigo
    '#8b5cf6', // violet
    '#a855f7', // purple
    '#ec4899', // pink
    '#f43f5e', // rose
];

export function getRandomTagColor(): string {
    return TAG_COLORS[Math.floor(Math.random() * TAG_COLORS.length)];
}

export function generateChatTitle(message: string): string {
    // Take first 50 characters, or up to the first sentence/newline
    const maxLength = 50;
    const firstLine = message.split('\n')[0];
    const firstSentence = firstLine.split(/[.!?]/)[0];

    let title = firstSentence.slice(0, maxLength);
    if (title.length < firstSentence.length) {
        title += '...';
    }

    return title || 'New Chat';
}

export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}
