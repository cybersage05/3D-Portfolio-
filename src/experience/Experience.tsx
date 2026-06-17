import { CameraRig } from './CameraRig'
import { Sky } from './Sky'
import { Terrain } from './Terrain'
import { GrassField } from './GrassField'
import { GuidingPath } from './Paths'
import { AmbientMotes, Birds, Clouds } from './Atmosphere'
import { EngineeringLandmarks } from './EngineeringLandmarks'
import { Landmark } from './Landmark'
import { ValleyOfOrigins } from './regions/ValleyOfOrigins'
import { TelecomPlateau } from './regions/TelecomPlateau'
import { CanyonOfDefects } from './regions/CanyonOfDefects'
import { QualityCitadel } from './regions/QualityCitadel'
import { AutomationHighlands } from './regions/AutomationHighlands'
import { DistantCity } from './regions/Summit'
import { POIS } from '../journey'

export function Experience() {
  return (
    <>
      <CameraRig />

      {/* Atmosphere & light — warm sunrise over a misty world */}
      <fog attach="fog" args={['#b8cad6', 110, 1500]} />
      <hemisphereLight args={['#a8c8d8', '#3a5a48', 0.7]} />
      <ambientLight intensity={0.22} />
      <directionalLight position={[120, 260, -900]} color="#ddeef8" intensity={1.9} />
      {/* Soft fill from behind the camera so structures aren't pure silhouettes */}
      <directionalLight position={[-80, 200, 600]} color="#b0d4e8" intensity={0.6} />

      <Sky />
      <Terrain />
      <GuidingPath />
      <GrassField />

      <AmbientMotes />
      <Clouds />
      <Birds />
      <EngineeringLandmarks />

      <ValleyOfOrigins />
      <TelecomPlateau />
      <CanyonOfDefects />
      <QualityCitadel />
      <AutomationHighlands />
      <DistantCity />

      {POIS.map((poi) => (
        <Landmark key={poi.id} poi={poi} />
      ))}
    </>
  )
}
