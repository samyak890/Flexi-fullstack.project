import { Canvas, useThree } from '@react-three/fiber';
import { PresentationControls, Float, Environment, RoundedBox, Text } from '@react-three/drei';
import { forwardRef, useImperativeHandle } from 'react';

function CardMesh({ theme }) {
  const primary = theme?.primary || '#667eea';
  const secondary = theme?.secondary || '#5a67d8';
  return (
    <RoundedBox args={[3.2, 2, 0.12]} radius={0.15} smoothness={8} creaseAngle={0.4}>
      <meshStandardMaterial color={primary} metalness={0.1} roughness={0.4} />
    </RoundedBox>
  );
}

const CaptureHelper = forwardRef(function CaptureHelperInner(_, ref) {
  const { gl } = useThree();
  useImperativeHandle(ref, () => ({
    toDataURL: () => gl.domElement.toDataURL('image/png'),
  }), [gl]);
  return null;
});

const ThreeCard = forwardRef(({ theme, name, title, company }, ref) => {
  return (
    <div style={{ width: '100%', height: 260 }} aria-label="3D business card preview">
  <Canvas camera={{ position: [0, 0, 4], fov: 50 }} gl={{ preserveDrawingBuffer: true }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 3]} intensity={1} />
        <Environment preset="city" />
        <CaptureHelper ref={ref} />
        <PresentationControls global polar={[-0.2, 0.2]} azimuth={[-0.5, 0.5]}>
          <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.6}>
            <CardMesh theme={theme} />
            {/* Text */}
            <group position={[0, 0.2, 0.07]}>
              <Text fontSize={0.2} color="#ffffff" anchorX="center" anchorY="middle">
                {name || ''}
              </Text>
            </group>
            <group position={[0, -0.1, 0.07]}>
              <Text fontSize={0.12} color="#e2e8f0" anchorX="center" anchorY="middle">
                {title || ''}
              </Text>
            </group>
            <group position={[0, -0.35, 0.07]}>
              <Text fontSize={0.1} color="#cbd5e1" anchorX="center" anchorY="middle">
                {company || ''}
              </Text>
            </group>
          </Float>
        </PresentationControls>
      </Canvas>
    </div>
  );
});

export default ThreeCard;
