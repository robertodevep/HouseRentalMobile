    import React, { useState } from "react";
    import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Image,
    StyleSheet,
    ActivityIndicator,
    } from "react-native";
    import { Ionicons } from "@expo/vector-icons";
    import { useNavigation } from "@react-navigation/native";

    const HousePaiement = () => {
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");


    const handlePaiement = () => {

        if(!cardNumber || !name || !email || !expiry || !cvv){
            alert("Tout les champs sont obligatoire")
        }
        else{
            setIsLoading(true);

        // Simulation d'un paiement
        setTimeout(() => {
        setIsLoading(false);
        alert("💳 Paiement effectué avec succès !");
        navigation.goBack();
        }, 2000);
        }
    };

    return (
        <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        >
        {/* Bouton Retour */}
        <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
        >
            <Ionicons name="arrow-back" size={26} color="#2E86DE" />
        </TouchableOpacity>

        {/* En-tête avec image */}
        <View style={styles.header}>
            <Image
            source={{
                uri: "https://cdn-icons-png.flaticon.com/512/2830/2830280.png",
            }}
            style={styles.headerImage}
            />
            <Text style={styles.headerTitle}>Paiement de la Maison</Text>
            <Text style={styles.headerSubtitle}>
            Entrez vos informations de paiement pour finaliser votre réservation
            </Text>
        </View>

        {/* Formulaire */}
        <View style={styles.formContainer}>
            <Text style={styles.label}>Nom complet<Text style={styles.etoil}>*</Text></Text>
            <TextInput
            style={styles.input}
            placeholder="Entrez votre nom complete"
            placeholderTextColor="#aaa"
            value={name}
            onChangeText={setName}
            />

            <Text style={styles.label}>Email<Text style={styles.etoil}>*</Text></Text>
            <TextInput
            style={styles.input}
            placeholder="Entrez votre email"
            placeholderTextColor="#aaa"
            keyboardType="email-address" // pour afficher @ direcetement sur le clavier
            value={email}
            onChangeText={setEmail}
            />

            <Text style={styles.label}>Numéro de carte<Text style={styles.etoil}>*</Text></Text>
            <TextInput
            style={styles.input}
            placeholder="0000 0000 0000 0000"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            maxLength={16}
            value={cardNumber}
            onChangeText={setCardNumber}
            />

            <View style={styles.row}>
            <View style={styles.column}>
                <Text style={styles.label}>Expiration<Text style={styles.etoil}>*</Text></Text>
                <TextInput
                style={styles.input}
                placeholder="MM/AA"
                placeholderTextColor="#aaa"
                value={expiry}
                onChangeText={setExpiry} // masque la saisie
                maxLength={5}
                />
            </View>

            <View style={[styles.column, { marginLeft: 10 }]}>
                <Text style={styles.label}>CVV<Text style={styles.etoil}>*</Text></Text>
                <TextInput
                style={styles.input}
                placeholder="***"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
                secureTextEntry
                maxLength={3}
                value={cvv}
                onChangeText={setCvv}
                />
            </View>
            </View>

            {/* Bouton de paiement */}
            <TouchableOpacity
            style={styles.payButton}
            onPress={handlePaiement}
            disabled={isLoading}
            >
            {isLoading ? (
                <ActivityIndicator color="#fff" size="small" />
            ) : (
                <Text style={styles.payButtonText}>💳 Payer maintenant</Text>
            )}
            </TouchableOpacity>
        </View>
        </ScrollView>
    );
    };

    export default HousePaiement;

    const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: "#fff",
    },
    backButton: {
        marginBottom: 10,
        alignSelf: "flex-start",
    },
    header: {
        alignItems: "center",
        marginBottom: 20,
    },
    headerImage: {
        width: 80,
        height: 80,
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#2E86DE",
    },
    headerSubtitle: {
        textAlign: "center",
        fontSize: 14,
        color: "#777",
        marginTop: 5,
    },
    formContainer: {
        marginTop: 15,
    },
    label: {
        fontWeight: "600",
        fontSize: 14,
        marginBottom: 5,
        color: "#333",
    },
    etoil: {
        color: "red",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 15,
        fontSize: 15,
        backgroundColor: "#f9f9f9",
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    column: {
        flex: 1,
    },
    payButton: {
        backgroundColor: "#2E86DE",
        padding: 15,
        borderRadius: 10,
        marginTop: 10,
        alignItems: "center",
    },
    payButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
    });
