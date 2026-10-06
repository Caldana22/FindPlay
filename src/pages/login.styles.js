import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0e12',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginBottom: 32,
  },
  input: {
    backgroundColor: '#161920',
    color: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#252932',
  },
  forgotText: {
    color: '#a3e635',
    textAlign: 'right',
    fontSize: 13,
    marginBottom: 24,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#a3e635',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#0c0e12',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerText: {
    color: '#9ca3af',
    textAlign: 'center',
    fontSize: 14,
  },
  linkText: {
    color: '#a3e635',
    fontWeight: 'bold',
  },
});