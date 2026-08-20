import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#D9D9D9',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  iconText: {
    fontSize: 40,
  },
  title: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 40,
  },
  input: {
    width: '100%',
    backgroundColor: '#2C3539',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    color: '#FFFFFF',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 40,
  },
  checkbox: {
    width: 20,
    height: 20,
    backgroundColor: '#2C3539',
    marginRight: 10,
    borderRadius: 3,
  },
  checkboxText: {
    color: '#FFFFFF',
  },
  button: {
    backgroundColor: '#4A5D62',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 15,
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkText: {
    color: '#FFFFFF',
    fontSize: 14,
    textDecorationLine: 'underline',
  },

  closeButton: {
    position: 'absolute',
    top: 50, // Ajuste dependendo da barra de status do celular
    right: 25,
    padding: 10,
    zIndex: 10, // Garante que o botão seja clicável acima de outros elementos
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});
