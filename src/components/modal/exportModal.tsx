import { MoveRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MoonLoader } from "react-spinners";
import Datepicker from "../date-picker/datepicker";
import { useExport } from "../../hooks/export/useExport";

interface ExportModalProps {
    url: string;
    entite: string;
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const PERIODES = ["Aujourd'hui", "Hier", "7 derniers jours", "Le mois dernier", "Personnalisé"];

const getPlage = (periode: string) => {
    const now = new Date();    
    const [a, m, j] = [now.getFullYear(), now.getMonth(), now.getDate()];
    let debut = now;
    let fin = now;

    if (periode === "Hier") debut = fin = new Date(a, m, j - 1);
    if (periode === "7 derniers jours") debut = new Date(a, m, j - 6);
    if (periode === "Le mois dernier") {
        debut = new Date(a, m - 1, 1);
        fin = new Date(a, m, 0);
    }
    return [debut, fin];
};


const ExportModal = ({url, entite, isOpen, setIsOpen}: ExportModalProps) => {
    const [periode, setPeriode] = useState<string>(PERIODES[0]);
    const [format, setFormat] = useState<"xlsx" | "csv">("xlsx");
    const [dateDebut, setDateDebut] = useState<Date | undefined>();
    const [dateFin, setDateFin] = useState<Date | undefined>();
    const { exporter, isPending } = useExport(); 

    const choisirPeriode = (p: string) => {
        setPeriode(p);
        if (p === "Personnalisé") return; // on garde les dates affichées
        const [debut, fin] = getPlage(p);
        setDateDebut(debut);
        setDateFin(fin);
    };

    useEffect(() => {
        choisirPeriode(PERIODES[0]);
    }, [])

    console.log(dateDebut, dateFin);

    return (
        <div onClick={() => setIsOpen(!isOpen)} className="p-4 absolute top-0 left-0 z-30 bg-gris-1/70 w-full h-screen flex items-center justify-center">
            <div                
                onClick={(e) => e.stopPropagation()} 
                className="relative pt-4 rounded-3xl bg-gris-12 w-[35%] flex flex-col items-start justidy-center gap-4"
            >
                <div className="border-b border-gris-11 px-4 pb-4 sticky top-0 z-10 w-full flex items-center justify-between gap-4">
                    <span className="text-base text-gris-1 font-medium">Export de données</span>
                    <button type="button" onClick={() => setIsOpen(!isOpen)} className="border border-gris-11 size-6 rounded-full cursor-pointer flex items-center justify-center">
                        <X strokeWidth={2} className="size-4 stroke-gris-1"/>
                    </button>
                </div>
                <div className="px-4 w-full flex flex-col items-center justify-center gap-6">
                    {   entite !== "employes" && entite !== "vigiles" &&
                            <div className="w-full flex flex-col items-start justify-start gap-2">
                                <span className="text-sm text-gris-8 font-medium">Période</span>
                                <div className="border border-gris-11 p-1 overflow-x-auto rounded-lg w-full flex items-center space-x-0.5">
                                    {PERIODES.map((p) => (
                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => choisirPeriode(p)}
                                            aria-pressed={periode === p}
                                            className={`shrink-0 whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition duration-200 ${
                                            periode === p
                                                ? "bg-bleu-9 text-gris-12"
                                                : "text-gris-1 hover:bg-bleu-9 hover:text-gris-12"
                                            }`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>
                    }
                    {    
                        periode === PERIODES[PERIODES.length -1] &&
                        
                        <div className="w-full flex items-center justify-between space-x-4">
                            <div className="w-1/2 flex flex-col items-start justify-start gap-2"> 
                                <span className="text-sm text-gris-8 font-medium">Du</span>                            
                                <Datepicker 
                                    date={dateDebut}
                                    setDate={setDateDebut}
                                />
                            </div>
                            <div className="relative top-3.5">
                                <MoveRight size={28} color="#5F606A" strokeWidth={1.25} />
                            </div>
                            <div className="w-1/2 flex flex-col items-start justify-start gap-2"> 
                                <span className="text-sm text-gris-8 font-medium">Au</span>                            
                                <Datepicker 
                                    date={dateFin}
                                    setDate={setDateFin}
                                />
                            </div>
                        </div>
                        
                    }
                    <div className="w-full flex flex-col items-start justify-start gap-2">
                        <span className="text-sm text-gris-8 font-medium">Format</span>
                        <div className="w-full flex items-center justify-between space-x-4">
                            <button
                                onClick={() => setFormat("xlsx")} 
                                className={`cursor-pointer p-2.5 rounded-lg flex flex-1 items-center justify-between transition duration-200 hover:border-bleu-9 ${format === "xlsx" ? "border-[1.5px] border-bleu-9 bg-bleu-11/20" : "border-[1.5px] border-gris-11"}`}
                            >
                                <span className="text-sm text-gris-1 font-medium">Excel</span>
                                <div className={`rounded-full size-4 flex items-center justify-center ${format === "xlsx" ? "bg-bleu-9" : "border border-gris-11"}`}>
                                    {format === "xlsx" && <div className="rounded-full size-1.5 bg-gris-12" />}
                                </div>
                            </button>
                            <button
                                onClick={() => setFormat("csv")} 
                                className={`cursor-pointer p-2.5 rounded-lg flex flex-1 items-center justify-between transition duration-200 hover:border-bleu-9 ${format === "csv" ? "border-[1.5px] border-bleu-9 bg-bleu-11/20" : "border-[1.5px] border-gris-11"}`}
                            >
                                <span className="text-sm text-gris-1 font-medium">CSV</span>
                                <div className={`rounded-full size-4 flex items-center justify-center ${format === "csv" ? "bg-bleu-9" : "border border-gris-11"}`}>
                                    {format === "csv" && <div className="rounded-full size-1.5 bg-gris-12" />}
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="rounded-b-2xl border-t border-gris-11 pb-4 pt-3 px-4 w-full flex items-center justify-between">
                    <button
                        disabled={isPending}
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="cursor-pointer text-rouge text-sm font-medium underline underline-offset-4"
                    >
                        Annuler
                    </button>
                    {        
                        isPending ? (
                            <div className={`py-2 px-4 rounded-xl bg-bleu-9`}>                                                    
                                <MoonLoader color='#EEEEF0' size={24} />
                            </div>

                        ) : (
                            <button
                                disabled={isPending} 
                                onClick={async () => await exporter({url, entite, format, dateDebut, dateFin})}                                    
                                className={`py-1.75 px-3 rounded-lg bg-bleu-9 cursor-pointer text-gris-12 text-sm font-medium hover:bg-bleu-8 transion-all duration-200`}
                            >
                                Exporter                                               
                            </button>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default ExportModal
