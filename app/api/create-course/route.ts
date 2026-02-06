import { NextResponse } from "next/server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod;";

import { db } from "@/db";
import { courses, users } from "@/db/schema";
import { validateTopic } from "@/lib/validator";
