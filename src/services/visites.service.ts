import { toast } from "react-toastify";
import type { ApiResponse } from "../interfaces/apiResponse";
import type { FichierExporte } from "../interfaces/export";
import type { PagedResponse } from "../interfaces/pagedResponse";
import type { Visite, VisiteWithPersons } from "../interfaces/visite";
import { authenticatedRequest } from "../libs/authUtils";
import { TOAST_OPTIONS_ERROR, TOAST_OPTIONS_INFO } from "../constants/toastOption";


export const getVisitesRequest = async (
    page: number, 
    size: number, 
    sortBy: string = "idVisite", 
    orderBy: string = "desc",
    date?: string,
    etat?: string
): Promise<ApiResponse<PagedResponse<Visite>> | null> => {
    return await authenticatedRequest({
        url: `/visites`,
        method: "GET",
        params: {            
            page,
            size,
            sortBy,
            orderBy,
            date,
            etat
        }
    });
}

export const getVisiteRequest = async (id: number): Promise<ApiResponse<VisiteWithPersons> | null> => {
    return await authenticatedRequest({
        url: `/visites/${id}`,
        method: "GET",
    });
}

export const cloturerVisiteRequest = async (id: number) => {
    return await authenticatedRequest<ApiResponse<null>>({
        url: `/visites/${id}/cloture?type=NORMALE`,
        method: "PATCH",
        data: {}
    })
}

interface ExportVisiteParams {
    dateDebut: Date | undefined;
    dateFin: Date | undefined;
    format: "xlsx" | "csv";
}

export const exporterVisite = async ({format, dateDebut, dateFin}: ExportVisiteParams): Promise<FichierExporte> => {
    if (!dateDebut || !dateFin) {
        toast.info("Veuillez choisir une periode", TOAST_OPTIONS_INFO)
        throw new Error("L'export a échoué");
    }

    const debut = formater(dateDebut);
    const fin = formater(dateFin);

    const blob = await authenticatedRequest<Blob>({
        url: "/visites/export",  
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
    return {blob, nom: `visite_${debut.replace("-", "_")}_au_${fin.replace("-", "_")}.${extension}`}
}

const formater = (d: Date): string => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;