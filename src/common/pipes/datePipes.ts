export const dateToBrDate = (date?: Date) => {
    if (!date) {
        return ''
    }
    return date.toISOString().split('T')[0].split('-').reverse().join('/')
}