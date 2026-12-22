import { X } from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import ManualForm from "../employes/manualForm";
import ImportFile from "../dropzone/importFile";
import { employeReducer, initialState} from "../../interfaces/Employe";
import { useAjouterEmploye, useFetchEmploye, useImportEmploye, useModifierEmploye } from "../../hooks/employes/useFetchEmployes";
import { MoonLoader } from "react-spinners";
import { TOAST_OPTIONS_INFO } from "../../constants/toastOption";
import { toast } from "react-toastify";
import { isValidEmail, isValidPhone } from "../../utils/fieldValidation";

interface Props {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    employeId: number | null;    
    refetch: () => void;
}

const AjouterEmploye = ({isOpen, setIsOpen, refetch, employeId}: Props) => {
    const [isManual, setIsManual] = useState<boolean>(true)
    const [file, setFile] = useState<File[]>([])
    const { ajouterEmploye, isPending: isPendingAdd } = useAjouterEmploye({isPublicInscription: false});
    const { modifierEmploye, isPending: isPendingUpdate } = useModifierEmploye();   
    const { importerEmploye, isPending: isPendingImport } = useImportEmploye();    
    const [employe, dispatch] = useReducer(employeReducer, initialState)
    const { employe: employeToModify, isLoading, refetch: refetchAfterUpdate } = useFetchEmploye(employeId);    

    useEffect(() => {
        if (employeToModify) {
            dispatch({ type: "UPDATE", payload: employeToModify })
        }
    }, [employeToModify])

    const addEmploye = async () => {
        if (isManual) {
            if (employe.departement === "") {
                toast.error("Veuillez sélectionner un département", TOAST_OPTIONS_INFO)
                return
            }

            if (!employe.email && !employe.telephone) {
                toast.info("Le mail ou le téléphone est requis", TOAST_OPTIONS_INFO)
                return
            }

            if (employe.telephone && !isValidPhone(employe.telephone)) {
                toast.info("Veuillez saisir un numéro de téléphone valide", TOAST_OPTIONS_INFO)
                return
            }

            if (employe.email && !isValidEmail(employe.email)) {
                toast.info("Veuillez saisir une adresse email valide", TOAST_OPTIONS_INFO)
                return
            }
            
            await ajouterEmploye(employe)                            
        } else {
            if (file.length === 0) {
                toast.error("Veuillez choisir un fichier", TOAST_OPTIONS_INFO)
                return
            }
            importerEmploye(file[0])
        }
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()        
        
        try {    
            if (employeId === null) {
                await addEmploye()
            } else {
                await modifierEmploye({ id: employeId, data: employe })
            }
        } finally {
            refetch()
            if (employeId !== null) refetchAfterUpdate()
            dispatch({ type: "RESET" })
            setFile([])
        }
    }

    return (
        <div onClick={() => setIsOpen(!isOpen)} className="p-4 absolute top-0 left-0 z-30 bg-gris-1/70 w-full h-screen flex items-center justify-end">
            {   
                isLoading ? (
                    <div className="w-full h-full flex items-center justify-center">
                        <MoonLoader size={24} color="#0C7DEF" />
                    </div>
                ) : (
                        <form 
                            onSubmit={handleSubmit}
                            onClick={(e) => e.stopPropagation()} 
                            className="relative pt-4 rounded-3xl bg-gris-12 w-1/2 h-full flex flex-col items-start justidy-center gap-4"
                        >
                            <div className="sticky top-0 z-10 border-b border-gris-11 px-4 pb-3 w-full flex items-center justify-between gap-6">
                                <span className="text-base text-gris-1 font-medium">{employeId === null ? "Ajouter un employé" : "Modifier un employé"}</span>
                                <button type="button" onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
                                    <X strokeWidth={2} className="size-5 stroke-gris-1"/>
                                </button>
                            </div>
                            <div className="overflow-y-auto px-4 flex-1 w-full flex flex-col items-start justify-start gap-4">
                                {    
                                    employeId === null &&
                                    <div className="p-1 bg-gris-11/30 rounded-xl w-full flex items-center justify-between gap-1">
                                        <button
                                            type="button"
                                            onClick={() => setIsManual(true)}                                            
                                            className={`cursor-pointer border border-transparent px-4 py-2 w-1/2 rounded-lg text-sm font-medium transition duration-200 ${ isManual ?  "bg-bleu-9 text-gris-12 hover:bg-bleu-8" : "bg-transparent text-gris-10 hover:border-bleu-9 hover:text-bleu-9"}`}
                                        >
                                            Saisie manuelle
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsManual(false)}
                                            className={`cursor-pointer border border-transparent px-4 py-2 w-1/2 rounded-lg text-sm font-medium transition duration-200 ${ !isManual ?  "bg-bleu-9 text-gris-12 hover:bg-bleu-8" : "bg-transparent text-gris-10 hover:border-bleu-9 hover:text-bleu-9"}`}
                                        >
                                            Importer un fichier
                                        </button>
                                    </div>
                                }
                                {
                                    isManual && 
                                        <ManualForm  
                                            employe={employe}
                                            dispatch={dispatch}
                                            isUpdating={employeId != null}
                                            // employeId={employeId}
                                        />
                                }
                                {
                                    !isManual && <ImportFile setFile={setFile} file={file} />
                                }
                            </div>
                            <div className="rounded-b-2xl border-t border-gris-11 pt-3 pb-4 px-4 w-full flex items-center justify-between gap-4">
                                <button
                                    disabled={isPendingAdd || isPendingImport || isPendingUpdate}
                                    type="button"
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="cursor-pointer text-rouge text-sm font-medium underline underline-offset-4"
                                >
                                    Annuler
                                </button>                    
                                {        
                                    isPendingAdd || isPendingImport || isPendingUpdate ? (
                                        <div className={`py-2 px-4 rounded-xl bg-bleu-9`}>                                                    
                                            <MoonLoader color='#EEEEF0' size={24} />
                                        </div>

                                    ) : (
                                        <button
                                            disabled={isPendingAdd || isPendingImport || isPendingUpdate}
                                            type="submit" 
                                            className={`py-2 px-4 rounded-lg bg-bleu-9 cursor-pointer text-gris-12 text-sm font-medium hover:bg-bleu-8 transion-all duration-200`}
                                        >
                                            Soumettre                                               
                                        </button>
                                    )
                                }
                            </div>
                        </form>
                    )
            }
        </div>
    )
}

export default AjouterEmploye
