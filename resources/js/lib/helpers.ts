
/**
 * `<input type="date">` n'accepte que `YYYY-MM-DD`. Le modele serialise
 * actuellement en `d/m/Y` (voir Product::$casts), d'ou cette conversion. Elle
 * devient inutile le jour ou le cast passe a `date:Y-m-d`.
 */
export function toDateInputValue(value?: string): string | undefined {
    if (!value) {
        return undefined;
    }

    const french = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    if (french) {
        return french[3] + '-' + french[2] + '-' + french[1];
    }

    return value.slice(0, 10);
}
