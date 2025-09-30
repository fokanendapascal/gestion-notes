export function base64ToBlob(base64Array: string[], mimeType = 'application/pdf'): Blob {
    const byteCharacters = atob(base64Array.join(''));
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
}
