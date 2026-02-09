/**
 * Calculates the angle (in degrees) between three points (A, B, C).
 * B is the vertex (the joint being measured).
 */
export const calculateAngle = (a, b, c) => {
    if(!a || !b || !c) return 0;
    
    const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
    let angle = Math.abs(radians * 180.0 / Math.PI);
    
    if (angle > 180.0) {
        angle = 360 - angle;
    }
    return angle;
};

/**
 * Landmark Dictionary:
 * Shoulder(11/12), Elbow(13/14), Wrist(15/16), Hip(23/24), Knee(25/26), Ankle(27/28)
 */
export const exerciseSettings = {
    'squat': {
        name: 'Squat',
        // Angle: Hip -> Knee -> Ankle
        getAngle: (lm) => calculateAngle(lm[23], lm[25], lm[27]),
        isUp: (angle) => angle > 165, // Standing straight
        isDown: (angle) => angle < 95, // Deep squat
        instructions: "Keep feet shoulder-width. Lower hips below knees."
    },
    'pushup': {
        name: 'Push Up',
        // Angle: Shoulder -> Elbow -> Wrist
        getAngle: (lm) => calculateAngle(lm[11], lm[13], lm[15]),
        isUp: (angle) => angle > 160, // Arms locked
        isDown: (angle) => angle < 85, // Chest to floor
        instructions: "Keep your back straight and lower your chest."
    },
    'bicep_curl_right': {
        name: 'Right Bicep Curl',
        getAngle: (lm) => calculateAngle(lm[12], lm[14], lm[16]),
        isDown: (angle) => angle > 160, // Arm extended
        isUp: (angle) => angle < 35,    // Fully curled
        instructions: "Keep your elbow at your side. Curl toward shoulder."
    }
};