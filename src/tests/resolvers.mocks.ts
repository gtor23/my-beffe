export const resolversAppointmentsMocks = {
    appointments: [
        {
            id: "apt-005",
            patientId: "user-789",
            patientName: "Jerry Doe",
            date: "2026-05-12T10:00:00Z",
            serviceName: "General Checkup",
            providerName: "Dr. Smith",
            status: "CONFIRMED"
        }
    ]
};

export const resolversInvoicesMocks = {
    invoices: [
        {
            id: "inv-003",
            amount: 150.00,
            dueDate: "2026-04-20",
            status: "UNPAID",
            description: "Lab Results - Panel A"
        }
    ]
};