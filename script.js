document.addEventListener('DOMContentLoaded', () => {
    const planForm = document.getElementById('planForm');
    const roomCountInput = document.getElementById('roomCount');
    const decrementRooms = document.getElementById('decrementRooms');
    const incrementRooms = document.getElementById('incrementRooms');
    const planCanvas = document.getElementById('planCanvas');
    const suggestionsList = document.getElementById('suggestionsList');
    const downloadBtn = document.getElementById('downloadBtn');
    const planStatus = document.getElementById('planStatus');
    const constructionTypeSelect = document.getElementById('constructionType');
    const labelKitchen = document.getElementById('labelKitchen');
    const labelHall = document.getElementById('labelHall');
    const labelExtra = document.getElementById('labelExtra');
    const roomLabel = document.getElementById('roomLabel');
    const customTypeGroup = document.getElementById('customTypeGroup');
    const customTypeNameInput = document.getElementById('customTypeName');

    // Handle dynamic label changes based on construction type
    constructionTypeSelect.addEventListener('change', () => {
        const type = constructionTypeSelect.value;

        // Show/hide custom group
        customTypeGroup.style.display = type === 'custom' ? 'block' : 'none';

        // Update Labels
        if (type === 'commercial') {
            labelKitchen.textContent = 'Executive Pantry';
            labelHall.textContent = 'Imperial Lobby';
            labelExtra.textContent = 'Core Data Vault';
            roomLabel.textContent = 'Number of Business Suites';
        } else if (type === 'warehouse') {
            labelKitchen.textContent = 'Logistics Hub';
            labelHall.textContent = 'Grand Loading Bay';
            labelExtra.textContent = 'Command Center';
            roomLabel.textContent = 'Number of Storage Vaults';
        } else if (type === 'villa') {
            labelKitchen.textContent = 'Culinary Studio';
            labelHall.textContent = 'Imperial Ballroom';
            labelExtra.textContent = 'Leisure Pavilion';
            roomLabel.textContent = 'Number of Royal Suites';
        } else if (type === 'apartment') {
            labelKitchen.textContent = 'Gourmet Kitchen';
            labelHall.textContent = 'Stately Lounge';
            labelExtra.textContent = 'Veranda Suite';
            roomLabel.textContent = 'Number of Living Chambers';
        } else if (type === 'hospital') {
            labelKitchen.textContent = 'Medical Laboratory';
            labelHall.textContent = 'Stately Reception';
            labelExtra.textContent = 'Emergency Pavilion';
            roomLabel.textContent = 'Number of Care Wards';
        } else if (type === 'it-company') {
            labelKitchen.textContent = 'Innovation Lounge';
            labelHall.textContent = 'Grand Forum';
            labelExtra.textContent = 'Wellness Pavilion';
            roomLabel.textContent = 'Number of Work Hubs';
        } else if (type === 'supermarket') {
            labelKitchen.textContent = 'Billing Cathedral';
            labelHall.textContent = 'Grand Aisle';
            labelExtra.textContent = 'Treasury Room';
            roomLabel.textContent = 'Number of Retail Zones';
        } else {
            labelKitchen.textContent = 'Culinary Suite';
            labelHall.textContent = 'Grand Assembly Hall';
            labelExtra.textContent = 'Private Amenity Zone';
            roomLabel.textContent = 'Number of Primary Chambers';
        }
    });

    // Stepper logic
    decrementRooms.addEventListener('click', () => {
        if (roomCountInput.value > 1) roomCountInput.value--;
    });

    incrementRooms.addEventListener('click', () => {
        if (roomCountInput.value < 20) roomCountInput.value++;
    });

    planForm.addEventListener('submit', (e) => {
        e.preventDefault();
        generatePlan();
    });

    downloadBtn.addEventListener('click', () => {
        const exportArea = document.getElementById('planExportArea');
        html2canvas(exportArea, {
            scale: 2,
            backgroundColor: '#ffffff'
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'my-house-plan.png';
            link.href = canvas.toDataURL();
            link.click();
        });
    });

    function generatePlan() {
        const plotSize = parseInt(document.getElementById('plotSize').value);
        const rooms = parseInt(roomCountInput.value);
        const includeKitchen = document.getElementById('includeKitchen').checked;
        const includeHall = document.getElementById('includeHall').checked;
        const includeExtra = document.getElementById('includeExtra').checked;
        let constructionType = document.getElementById('constructionType').value;
        const customTypeName = document.getElementById('customTypeName').value || 'Custom Project';
        const facingDirection = document.getElementById('facing').value;

        if (constructionType === 'custom') {
            constructionType = customTypeName;
        }

        if (!plotSize || plotSize < 100) return;

        // Reset canvas
        planCanvas.innerHTML = '';
        planCanvas.classList.add('has-plan');
        planStatus.textContent = 'Generated';
        planStatus.style.background = '#dcfce7';
        planStatus.style.color = '#166534';
        downloadBtn.disabled = false;

        // Calculate Plot Dimensions
        const width = Math.sqrt(plotSize / 1.25);
        const length = plotSize / width;
        const maxCanvasWidth = 500;
        const scale = maxCanvasWidth / length;

        const container = document.createElement('div');
        const typeClass = constructionType.toLowerCase().replace(/\s+/g, '-');
        container.className = `floor-plan-container ${typeClass}`;
        container.style.width = `${length * scale}px`;
        container.style.height = `${width * scale}px`;

        // Add Branding & Seal
        const branding = document.createElement('div');
        branding.className = 'plan-branding';
        branding.innerHTML = `
            <div style="font-size: 0.5rem; opacity: 0.7; margin-bottom: 2px;">BY APPOINTMENT ONLY</div>
            <div style="font-weight: 800; letter-spacing: 2px;">NAVEEN & HARI DESIGN</div>
            <div style="font-size: 0.5rem; letter-spacing: 1px;">EST. 2024 | ${constructionType.toUpperCase()}</div>
        `;
        container.appendChild(branding);

        // Add Facing Indicator
        const facing = document.createElement('div');
        facing.className = 'facing-indicator';
        facing.innerHTML = `✧ FACING ${facingDirection.toUpperCase()} ✧`;
        container.appendChild(facing);

        const roomsData = [];

        // Room Naming Logic based on Construction Type
        const getPrimaryName = (index) => {
            const type = constructionType.toLowerCase();
            if (type.includes('commercial') || type.includes('office')) {
                const names = ['MD Cabin', 'HR Manager', 'Meeting Room', 'Accounts', 'Conference'];
                return names[index] || `Office Cabin ${index + 1}`;
            }
            if (type.includes('it-company')) {
                const names = ['Server Room', 'Director Cabin', 'HR Dept', 'Team Lead Hub', 'Strategy Room', 'Nap Room'];
                return names[index] || `Work Bay ${index + 1}`;
            }
            if (type.includes('hospital')) {
                const names = ['ICU Area', 'Doctors Unit', 'Pharmacy', 'Pathology Lab', 'Surgery Room', 'Consultation'];
                return names[index] || `Patient Ward ${index + 1}`;
            }
            if (type.includes('supermarket')) {
                const names = ['Bakery Zone', 'Dairy Fridge', 'Clothing Dept', 'Pharmacy', 'Admin Office'];
                return names[index] || `Display Aisle ${index + 1}`;
            }
            if (type.includes('villa')) {
                const names = ['Master Suite', 'Home Cinema', 'Library', 'Fitness Hub', 'Guest Chamber', 'Wine Bar'];
                return names[index] || `Luxury Suite ${index + 1}`;
            }
            if (type.includes('apartment')) {
                const names = ['Master Room', 'Kid\'s Room', 'Double Bed', 'Study Room', 'Store Room'];
                return names[index] || `Room ${index + 1}`;
            }
            if (type.includes('warehouse')) {
                const names = ['Loading Bay', 'Cold Storage', 'Forklift Zone', 'Inventory Hub'];
                return names[index] || `Storage Zone ${index + 1}`;
            }
            if (type !== 'residential') return `Room ${index + 1}`;
            return index === 0 ? 'Master Bedroom' : `Bedroom ${index + 1}`;
        };

        const getHallName = () => {
            const type = constructionType.toLowerCase();
            if (type.includes('commercial') || type.includes('office')) return 'Executive Lobby';
            if (type.includes('villa')) return 'Grand Staircase Hall';
            if (type.includes('apartment')) return 'Living Lounge';
            if (type.includes('warehouse')) return 'Main Cargo Terminal';
            if (type.includes('hospital')) return 'Central Waiting Hall';
            if (type.includes('it-company')) return 'Tech Interaction Lounge';
            if (type.includes('supermarket')) return 'Super Corridor';
            return 'Living Hall';
        };

        const getKitchenName = () => {
            const type = constructionType.toLowerCase();
            if (type.includes('commercial') || type.includes('office')) return 'Staff Pantry';
            if (type.includes('warehouse')) return 'Loading Staff Office';
            if (type.includes('hospital')) return 'Medication Station';
            if (type.includes('it-company')) return 'Cafeteria / Hub';
            if (type.includes('supermarket')) return 'Billing Counters';
            return 'Kitchen';
        };

        const getExtraName = () => {
            const type = constructionType.toLowerCase();
            if (type.includes('commercial') || type.includes('office')) return 'Server Room / IT Dept';
            if (type.includes('warehouse')) return 'Executive Office Suite';
            if (type.includes('villa')) return 'Swimming Pool / Lounge';
            if (type.includes('apartment')) return 'Private Balcony Area';
            if (type.includes('hospital')) return 'Ambulance Bay / Entry';
            if (type.includes('it-company')) return 'Recreation Hub / Gym';
            if (type.includes('supermarket')) return 'Inventory Stock Room';
            return 'Parking / Garden Area';
        };

        const getRoomType = (index) => {
            const type = constructionType.toLowerCase();
            if (type.includes('commercial') || type.includes('office') || type.includes('it-company')) return 'office';
            if (type.includes('hospital')) return 'suite';
            if (type.includes('warehouse') || type.includes('supermarket')) return 'retail';
            return 'bedroom';
        };

        const socialWidthPerc = (includeHall || includeKitchen || includeExtra) ? 0.35 : 0;
        const privateWidthPerc = 1 - socialWidthPerc;

        // Specialized Subdivision for Left Social Pane
        let currentY = 0;
        const totalSocialZones = (includeHall ? 1 : 0) + (includeKitchen ? 1 : 0) + (includeExtra ? 1 : 0);

        if (includeHall) {
            let hHeight = width;
            if (totalSocialZones === 2) hHeight = width * 0.6;
            if (totalSocialZones === 3) hHeight = width * 0.5;

            roomsData.push({
                name: getHallName(),
                type: (constructionType.toLowerCase().includes('commercial') || constructionType.toLowerCase().includes('warehouse') || constructionType.toLowerCase().includes('it-company')) ? 'lobby' : 'hall',
                x: 0,
                y: currentY,
                w: length * socialWidthPerc,
                h: hHeight
            });
            currentY += hHeight;
        }

        if (includeKitchen) {
            let kHeight = width - currentY;
            if (includeExtra) kHeight = width * 0.25;

            roomsData.push({
                name: getKitchenName(),
                type: 'kitchen',
                x: 0,
                y: currentY,
                w: length * socialWidthPerc,
                h: kHeight
            });
            currentY += kHeight;
        }

        if (includeExtra) {
            const eHeight = width - currentY;
            roomsData.push({
                name: getExtraName(),
                type: 'utility',
                x: 0,
                y: currentY,
                w: length * socialWidthPerc,
                h: eHeight
            });
        }

        // Main Rooms Area
        const bx = length * socialWidthPerc;
        const bZoneW = length * privateWidthPerc;
        const bZoneH = width;

        // Improved grid for up to 20 rooms
        let cols = 1;
        let rows = 1;
        if (rooms <= 2) { rows = rooms; cols = 1; }
        else if (rooms <= 6) { rows = 3; cols = 2; }
        else if (rooms <= 12) { rows = 4; cols = 3; }
        else { rows = 5; cols = 4; }

        const rW = bZoneW / cols;
        const rH = bZoneH / rows;

        for (let i = 0; i < rooms; i++) {
            const ix = i % cols;
            const iy = Math.floor(i / cols);
            roomsData.push({
                name: getPrimaryName(i),
                type: getRoomType(i),
                x: bx + (ix * rW),
                y: iy * rH,
                w: rW,
                h: rH
            });
        }

        // Add a small Toilet/Bath if there's space
        if (plotSize > 500) {
            const tSize = 5; // 5x5 ft
            roomsData.push({
                name: 'Bath/WC',
                type: 'utility',
                x: bx - (tSize * 1.5), // Tuck it near the bedrooms
                y: width - tSize,
                w: tSize,
                h: tSize
            });
        }

        // Render rooms
        roomsData.forEach(room => {
            const roomEl = document.createElement('div');
            roomEl.className = `room ${room.type}`;
            roomEl.style.left = `${room.x * scale}px`;
            roomEl.style.top = `${room.y * scale}px`;
            roomEl.style.width = `${room.w * scale}px`;
            roomEl.style.height = `${room.h * scale}px`;

            const label = document.createElement('div');
            label.className = 'room-label';
            label.textContent = room.name;

            const dims = document.createElement('div');
            dims.className = 'room-dims';
            dims.textContent = `${Math.round(room.w)}' \u00D7 ${Math.round(room.h)}'`;

            roomEl.appendChild(label);
            roomEl.appendChild(dims);
            container.appendChild(roomEl);
        });

        planCanvas.appendChild(container);
        updateSuggestions(roomsData, constructionType);
        updateAnalysis(plotSize, constructionType);
    }

    function updateAnalysis(size, type) {
        const estBudget = document.getElementById('estBudget');
        const estDuration = document.getElementById('estDuration');

        let rate = 150; // Default
        let duration = "12 - 14 Months";

        const lowerType = type.toLowerCase();

        if (lowerType.includes('commercial')) { rate = 3500; duration = "18 - 22 Lunar Cycles"; }
        else if (lowerType.includes('villa')) { rate = 5500; duration = "24 - 30 Lunar Cycles"; }
        else if (lowerType.includes('apartment')) { rate = 2800; duration = "36 - 48 Lunar Cycles"; }
        else if (lowerType.includes('warehouse')) { rate = 1800; duration = "10 - 14 Lunar Cycles"; }
        else if (lowerType.includes('hospital')) { rate = 6500; duration = "30 - 42 Lunar Cycles"; }
        else if (lowerType.includes('it-company')) { rate = 4200; duration = "16 - 20 Lunar Cycles"; }
        else if (lowerType.includes('supermarket')) { rate = 2200; duration = "12 - 16 Lunar Cycles"; }
        else { rate = 2500; duration = "12 - 18 Lunar Cycles"; }

        const totalCost = size * rate;
        estBudget.textContent = `₹${totalCost.toLocaleString()}`;
        estDuration.textContent = duration;
    }

    function updateSuggestions(rooms, constructionType) {
        suggestionsList.innerHTML = '';

        rooms.forEach(room => {
            if (room.type === 'utility') return;

            const suggestion = document.createElement('div');
            suggestion.className = 'suggestion-item';

            let tip = "";
            if (constructionType === 'commercial') {
                if (room.type === 'office') tip = "Standard Office: 100-150 sq.ft. per person";
                if (room.type === 'lobby') tip = "Lobby: Should be 10-15% of total area";
                if (room.type === 'kitchen') tip = "Pantry: 50-80 sq.ft. is sufficient";
            } else if (constructionType === 'villa') {
                if (room.type === 'bedroom') tip = "Luxury Suite: 250+ sq.ft. with walk-in closet";
                if (room.type === 'hall') tip = "Grand Hall: High ceilings recommended";
                if (room.type === 'kitchen') tip = "Chef's Kitchen: 150-200 sq.ft.";
            } else if (constructionType === 'apartment') {
                if (room.type === 'bedroom') tip = "Compact Living: 10'\u00D711' - 11'\u00D713'";
                if (room.type === 'hall') tip = "Dining/Living: Integrated space optimized for flow";
            } else if (constructionType === 'warehouse') {
                if (room.type === 'retail') tip = "Clear Height: 20ft+ recommended for storage";
                if (room.type === 'lobby') tip = "Loading Dock: Ensure wide access for trucks";
            } else if (constructionType === 'hospital') {
                if (room.type === 'suite') tip = "Patient Care: Sanitized airflow & emergency exits";
                if (room.type === 'lobby') tip = "Waiting Area: 10-20 sq.ft. per person";
                if (room.type === 'kitchen') tip = "Lab/Pharmacy: Close proximity to ICU";
            } else if (constructionType === 'it-company') {
                if (room.type === 'office') tip = "Hub: 60-80 sq.ft. per workstation";
                if (room.type === 'lobby') tip = "Conference: Standard 20-30 person capacity";
            } else if (constructionType === 'supermarket') {
                if (room.type === 'retail') tip = "Inventory: Optimized shelf-racking flow";
                if (room.type === 'kitchen') tip = "Billing: Position near primary exit/entry";
            } else {
                if (room.type === 'bedroom') tip = "Standard: 10'\u00D712' - 12'\u00D714'";
                if (room.type === 'kitchen') tip = "Standard: 8'\u00D710' - 10'\u00D712'";
                if (room.type === 'hall') tip = "Standard: 12'\u00D716' - 15'\u00D720'";
            }

            suggestion.innerHTML = `
                <strong>${room.name}</strong>
                <span>${tip} | Current: ${Math.round(room.w)}'\u00D7${Math.round(room.h)}'</span>
            `;
            suggestionsList.appendChild(suggestion);
        });
    }
});
