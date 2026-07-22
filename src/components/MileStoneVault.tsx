import React, { useContext, useEffect, useRef } from "react";
import { OrbitContext } from "../context/OrbitContext";
import { gsap } from "gsap/gsap-core"; 

export const MilestoneVault: React.FC = () => {
    const context = useContext(OrbitContext)
    if(!context) return null;
    const { state } = context;
    const vaultRef = useRef<HTMLDivElement>(null);

    useEffect(() =>{
        if(vaultRef.current && state.milestonesCount > 0){
            gsap.fromTo(vaultRef.current.querySelectorAll('.star-badge'),
            { opacity:0, scale:0.3, y:30 },
            { opacity: 1, scale: 1, y:0, stagger: 0.15, duration: 0.5, ease: 'back-out(2)'}
        )
        }
    }, [ state.milestonesCount ])
    return ( 
        <div ref={vaultRef} className="bg-amber-100 p-6 rounded-[32px] shadow-clay-light border border-amber-200/50">
            <h2 className="text-amber-800 font-black text-lg mb-4">
                Milestones Earned ({state.milestonesCount})
            </h2>
            <div className="flex flex-wrap gap-4">
                { Array.from({ length: state.milestonesCount }).map((_, i) => (
                    <div key={i}
                        className="star-badge w-12 h-12 bg-amber-400 rounded-full shadow-clay-btn border border-amber-300 flex items-center justify-center text-white font-black text-xl"
                    >
                        *
                    </div>
                ))}
            </div>
        </div>
      );
}
 
export default MilestoneVault;