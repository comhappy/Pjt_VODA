import { OpenVidu } from 'openvidu-browser';

let OV = null;

export const createOpenVidu = () => {
  OV = new OpenVidu();
  return OV;
};

export const getOpenVidu = () => OV;

export const initSession = () => {
  if (!OV) {
    OV = new OpenVidu();
  }
  return OV.initSession();
};

export const connectSession = async (session, token, callbacks = {}) => {
  const { onStreamCreated, onStreamDestroyed, onException } = callbacks;

  session.on('streamCreated', (event) => {
    const subscriber = session.subscribe(event.stream, undefined);
    const name = parseConnectionData(event.stream.connection.data);
    onStreamCreated?.({ streamManager: subscriber, name });
  });

  session.on('streamDestroyed', (event) => {
    onStreamDestroyed?.(event.stream.streamId);
  });

  session.on('exception', (exception) => {
    onException?.(exception);
  });

  await session.connect(token);
  return session;
};

export const disconnectSession = (session) => {
  if (session) {
    session.disconnect();
  }
};

const parseConnectionData = (data) => {
  if (!data) return '알 수 없음';

  try {
    const parsed = JSON.parse(data);
    return parsed.name || parsed.clientData || '알 수 없음';
  } catch {
    return data || '알 수 없음';
  }
};
