import { toast } from "react-toastify";
import { TOAST_OPTIONS_ERROR, TOAST_OPTIONS_INFO } from "../constants/toastOption";
import { authenticatedRequest } from "../libs/authUtils";
import type { FichierExporte } from "../interfaces/export";

interface ExportParams {
    url: string,
    entite: string,
    dateDebut: Date | undefined;
    dateFin: Date | undefined;
    format: "xlsx" | "csv";
}

export const exportDonnees = async ({url, entite, format, dateDebut, dateFin}: ExportParams): Promise<FichierExporte> => {
    if (!dateDebut || !dateFin) {
        toast.info("Veuillez choisir une periode", TOAST_OPTIONS_INFO)
        throw new Error("L'export a échoué");
    }

    const debut = formater(dateDebut);
    const fin = formater(dateFin);

    const blob = await authenticatedRequest<Blob>({
        url,  
        method: "GET",      
        params: {
            format,
            dateDebut: debut,
            dateFin: fin
        },
        responseType: "blob"
    })

    if (!blob) {
        toast.success("Une erreur est survenue lors de l'export des données", TOAST_OPTIONS_ERROR)
        throw new Error("L'export a échoué");
    };
 
    const extension = format === "xlsx" ? "xlsx" : "csv"; 
    return {blob, nom: `${entite}_${debut.replaceAll("-", "_")}_au_${fin.replaceAll("-", "_")}.${extension}`}
}

const formater = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;