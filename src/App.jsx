// ==============================================================
// App.jsx
// State machine simples — substitui react-router (overhead
// desnecessário para 6 telas). AnimatePresence faz transições.
// ==============================================================

import { AnimatePresence, motion } from 'framer-motion';
import { GameProvider, useGame, SCREENS } from './context/GameContext.jsx';
import { MenuScreen } from './screens/MenuScreen.jsx';
import { GameScreen } from './screens/GameScreen.jsx';
import { SettingsScreen } from './screens/SettingsScreen.jsx';
import { CreditsScreen } from './screens/CreditsScreen.jsx';
import { CuriositiesScreen } from './screens/CuriositiesScreen.jsx';
import { GameOverScreen } from './screens/GameOverScreen.jsx';

const ScreenRouter = () => {
  const { screen } = useGame();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screen}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {screen === SCREENS.MENU && <MenuScreen />}
        {screen === SCREENS.GAME && <GameScreen />}
        {screen === SCREENS.SETTINGS && <SettingsScreen />}
        {screen === SCREENS.CREDITS && <CreditsScreen />}
        {screen === SCREENS.CURIOSITIES && <CuriositiesScreen />}
        {screen === SCREENS.GAMEOVER && <GameOverScreen />}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <GameProvider>
      <ScreenRouter />
    </GameProvider>
  );
}
