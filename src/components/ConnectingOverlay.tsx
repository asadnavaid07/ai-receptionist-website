import { AnimatePresence, motion } from "framer-motion";

interface Props {
  visible: boolean;
}

export default function ConnectingOverlay({ visible }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="connecting-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: "#000000" }}
        >
          <motion.div
            className="absolute pointer-events-none rounded-full"
            style={{
              width: "80vmax",
              height: "80vmax",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(220,38,38,0.2) 0%, rgba(220,38,38,0.05) 45%, transparent 70%)",
            }}
            animate={{ scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
            <motion.div
              className="flex items-center gap-2.5"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <img
                src="/logo.webp"
                alt="Callacy AI"
                className="w-9 h-9 rounded-xl object-contain"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-red-400 to-white bg-clip-text text-transparent">
                Callacy AI
              </span>
            </motion.div>
            <div className="relative flex items-center justify-center">
              {[0, 1].map((i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: 200 + i * 62,
                    height: 200 + i * 62,
                    border: "1px solid rgba(220,38,38,0.15)",
                  }}
                  animate={{ scale: [1, 1.13, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    delay: i * 1.0,
                    ease: "easeOut",
                  }}
                />
              ))}
              <div className="relative w-44 h-44 flex items-center justify-center">
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 200deg, rgba(220,38,38,0.3) 230deg, rgba(239,68,68,0.7) 260deg, rgba(248,113,113,0.95) 285deg, rgba(252,165,165,1) 305deg, rgba(254,202,202,0.85) 325deg, rgba(254,202,202,0.3) 345deg, transparent 360deg)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    inset: "-6px",
                    background:
                      "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 200deg, rgba(220,38,38,0.12) 230deg, rgba(239,68,68,0.3) 260deg, rgba(248,113,113,0.45) 285deg, rgba(252,165,165,0.5) 305deg, rgba(254,202,202,0.35) 325deg, transparent 355deg, transparent 360deg)",
                    filter: "blur(10px)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                />
                <div
                  className="absolute rounded-full"
                  style={{ inset: "4px", background: "#000000" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-end gap-[3.5px]" style={{ height: 48 }}>
                    {[6, 14, 22, 32, 40, 32, 22, 14, 6].map((peak, i) => (
                      <motion.div
                        key={i}
                        className="rounded-full"
                        style={{
                          width: 3,
                          background:
                            "linear-gradient(to top, rgba(220,38,38,0.85), rgba(248,113,113,0.9))",
                        }}
                        animate={{ height: [peak * 0.3, peak, peak * 0.3] }}
                        transition={{
                          duration: 0.55 + i * 0.055,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.07,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <motion.div
              className="flex flex-col items-center gap-3 max-w-[280px]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <p className="text-[1.15rem] font-semibold tracking-tight flex items-baseline justify-center gap-px">
                <span>Connecting your call</span>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      delay: i * 0.28,
                      ease: "easeInOut",
                    }}
                  >
                    .
                  </motion.span>
                ))}
              </p>
              <div className="w-8 h-px bg-white/10" />
              <p className="text-gray-300 text-[13px] font-medium leading-relaxed">
                World&apos;s first AI call agents with{" "}
                <span className="text-red-400 font-semibold">sub-300ms response</span>
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-0.5">
                {["Human-like voice", "Always on", "Zero wait time"].map((feat) => (
                  <span
                    key={feat}
                    className="text-[10px] text-gray-500 border border-red-900/30 rounded-full px-2.5 py-1 font-medium tracking-wide"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
