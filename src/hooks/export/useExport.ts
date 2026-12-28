import { useMutation } from "@tanstack/react-query";
import { exportDonnees } from "../../services/export.service";
import { toast } from "react-toastify";
import { TOAST_OPTIONS_ERROR, TOAST_OPTIONS_SUCCESS } from "../../constants/toastOption";

export const useExport = () => {
    const {mutateAsync, isPending} = useMutation({
        mutationFn: exportDonnees,
        onSuccess: ({blob, nom}) => {
            const url = URL.createObjectURL(blob);
            const lien = document.createElement("a");
            lien.href = url;
            lien.download = nom;
            lien.click();
            URL.revokeObjectURL(url);         

            toast.success("Les données ont été exportées avec succès", TOAST_OPTIONS_SUCCESS)
        },
        onError: (error) => {toast.error(error.message ?? "Erreur lors de l'exportation de données", TOAST_OPTIONS_ERROR)}
    })

    return {exporter: mutateAsync, isPending}
}