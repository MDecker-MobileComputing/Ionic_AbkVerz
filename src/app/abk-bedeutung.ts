/**
 * Ein Objekt dieser Klasse kapselt ein Paar von Abkürzung (Key) und Array mit
 * zugehörigen Bedeutungen (Value für Key).
 */
export class AbkBedeutung {

    /**
     * Konstruktor für die Erstellung eines AbkBedeutung-Objekts.
     *
     * @param abkuerzung Die Abkürzung, z.B. "OOO"
     *
     * @param bedeutungen Ein Array mit den zugehörigen Bedeutungen,
     *        z.B. [ "Out of Order", "Out of Office" ]
     */
    constructor( public abkuerzung : string,
                 public bedeutungen: string[]
               ) {}
}
