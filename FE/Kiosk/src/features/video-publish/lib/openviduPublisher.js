import { OpenVidu } from 'openvidu-browser';

export const createPublisher = async (videoSource = undefined) => {
  const OV = new OpenVidu();
  const session = OV.initSession();

  session.on('exception', (exception) => {
    console.error('Session exception:', exception);
  });

  const publisher = await OV.initPublisherAsync(undefined, {
    audioSource: false,
    videoSource: videoSource,
    publishAudio: false,
    publishVideo: true,
    resolution: '640x480',
    frameRate: 30,
    mirror: false,
  });

  return { OV, session, publisher };
};

export const connectAndPublish = async (session, publisher, token, cameraName) => {
  await session.connect(token, { clientData: cameraName });
  await session.publish(publisher);
};

export const disconnectSession = (session) => {
  if (session) {
    session.disconnect();
  }
};

export const getAvailableCameras = async () => {
  const OV = new OpenVidu();
  const devices = await OV.getDevices();
  return devices.filter((device) => device.kind === 'videoinput');
};
