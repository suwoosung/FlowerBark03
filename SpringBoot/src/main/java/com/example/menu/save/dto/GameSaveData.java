package com.example.menu.save.dto;

import java.util.List;

public class GameSaveData {

    public List<PetSaveData> ownedPets;
    public int petBoxCapacity;
    public List<String> spokenIDs;
    public List<QuestSaveData> quests;
    public List<InventorySlotSaveData> inventory;
    public int gold;
}